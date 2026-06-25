import {
  Injectable,
  BadRequestException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Decimal } from '@prisma/client/runtime/library';

const NABOOPAY_BASE = 'https://api.naboopay.com';

export type MethodePaiement = 'WAVE' | 'ORANGE_MONEY';

@Injectable()
export class NabooPayService {
  constructor(private readonly prisma: PrismaService) {}

  private get apiKey(): string {
    const key = process.env.NABOOPAY_API_KEY;
    if (!key || key === 'your_naboopay_api_key_here') {
      throw new InternalServerErrorException('Clé API NabooPay non configurée');
    }
    return key;
  }

  private async nabooFetch(method: string, path: string, body?: object) {
    console.log(`[NabooPay] ${method} ${path}`, body ? JSON.stringify(body) : '');
    const res = await fetch(`${NABOOPAY_BASE}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    console.log(`[NabooPay] status=${res.status} response:`, JSON.stringify(data));
    if (!res.ok) {
      const raw = (data as any)?.message || (data as any)?.detail || (data as any)?.error || `Erreur NabooPay ${res.status}`;
      // Traduit les erreurs NabooPay en français
      const msg =
        raw === 'Insufficient balance'
          ? 'Solde marchand NabooPay insuffisant — rechargez le compte sur app.naboopay.com'
          : raw === 'Failed to withdraw'
          ? 'Retrait refusé par NabooPay — solde Wave insuffisant sur le compte marchand (app.naboopay.com)'
          : typeof raw === 'string' && raw.includes('failed in orange level')
          ? 'Retrait refusé par NabooPay — solde Orange Money insuffisant sur le compte marchand (app.naboopay.com)'
          : raw === 'Invalid url'
          ? 'URL de retour invalide'
          : raw;
      throw new BadRequestException(msg);
    }
    return data;
  }

  private toNabooMethod(methode: MethodePaiement): string {
    // L'API v1 attend les méthodes en MAJUSCULES (enum Wallet du SDK officiel)
    return methode === 'WAVE' ? 'WAVE' : 'ORANGE_MONEY';
  }

  async initierDepot(
    walletId: string,
    montant: number,
    methode: MethodePaiement,
  ) {
    if (montant <= 0) throw new BadRequestException('Montant invalide');

    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: walletId },
    });
    if (!wallet) throw new NotFoundException('Portefeuille non trouvé');

    const appUrl = process.env.APP_URL ?? 'https://eyespay.sn';
    const data: any = await this.nabooFetch('POST', '/api/v1/transaction/create-transaction', {
      method_of_payment: [this.toNabooMethod(methode)],
      products: [
        {
          name: 'Dépôt EyesPay',
          category: 'Dépôt',
          amount: montant,
          quantity: 1,
          description: 'Rechargement portefeuille EyesPay',
        },
      ],
      success_url:        appUrl,
      error_url:          appUrl,
      fees_customer_side: true,
      is_escrow:          false,
      is_merchant:        false,
    });

    await this.prisma.depotNaboo.create({
      data: {
        walletId,
        orderId: data.order_id,
        montant: new Decimal(montant),
        methode,
      },
    });

    return {
      checkout_url: data.checkout_url,
      orderId: data.order_id,
    };
  }

  async handleWebhook(payload: any) {
    const { order_id, status } = payload ?? {};
    if (!order_id) return { ignored: true };

    const isPaid =
      status === 'complete' ||
      status === 'completed' ||
      status === 'paid' ||
      status === 'done';

    if (!isPaid) return { ignored: true };

    const depot = await this.prisma.depotNaboo.findUnique({
      where: { orderId: order_id },
    });
    if (!depot || depot.statut !== 'EN_ATTENTE') return { ignored: true };

    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: depot.walletId },
    });
    if (!wallet) return { ignored: true };

    const nouveauSolde = wallet.solde.add(depot.montant);

    await this.prisma.$transaction([
      this.prisma.portefeuille.update({
        where: { id: depot.walletId },
        data: { solde: nouveauSolde },
      }),
      this.prisma.depotNaboo.update({
        where: { orderId: order_id },
        data: { statut: 'CONFIRME' },
      }),
      this.prisma.historiqueWallet.create({
        data: {
          walletId: depot.walletId,
          typeOperation: 'DEPOT',
          montant: depot.montant,
          soldeApres: nouveauSolde,
        },
      }),
    ]);

    return { success: true, walletId: depot.walletId };
  }

  async verifierStatutDepot(orderId: string) {
    const depot = await this.prisma.depotNaboo.findUnique({
      where: { orderId },
    });
    if (!depot) throw new NotFoundException('Dépôt introuvable');

    // Lecture seule — le crédit du portefeuille ne se fait QUE via le webhook
    // pour garantir que NabooPay a réellement encaissé le paiement
    return { statut: depot.statut, montant: depot.montant };
  }

  async initierRetrait(
    walletId: string,
    montant: number,
    methode: MethodePaiement,
    telephone: string,
    nomComplet: string,
  ) {
    const MIN_RETRAIT = 100;
    if (montant <= 0) throw new BadRequestException('Montant invalide');
    if (montant < MIN_RETRAIT) throw new BadRequestException(`Montant minimum de retrait : ${MIN_RETRAIT} XOF`);

    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: walletId },
    });
    if (!wallet) throw new NotFoundException('Portefeuille non trouvé');

    if (new Decimal(montant).greaterThan(wallet.solde)) {
      throw new BadRequestException('Solde insuffisant');
    }

    const nouveauSolde = wallet.solde.minus(new Decimal(montant));

    await this.prisma.$transaction([
      this.prisma.portefeuille.update({
        where: { id: walletId },
        data: { solde: nouveauSolde },
      }),
      this.prisma.historiqueWallet.create({
        data: {
          walletId,
          typeOperation: 'RETRAIT',
          montant: new Decimal(montant),
          soldeApres: nouveauSolde,
        },
      }),
    ]);

    try {
      // L'API v1 sélectionne la méthode via l'URL (/cashout/wave ou /cashout/orange-money)
      const cashoutPath =
        methode === 'WAVE'
          ? '/api/v1/cashout/wave'
          : '/api/v1/cashout/orange-money';
      const data = await this.nabooFetch('POST', cashoutPath, {
        full_name: nomComplet,
        amount: montant,
        phone_number: telephone,
      });
      console.log('[NabooPay retrait] réponse:', JSON.stringify(data));
      return data;
    } catch (err) {
      console.error('[NabooPay retrait] erreur:', (err as any)?.message);
      // Remboursement automatique si NabooPay échoue
      await this.prisma.$transaction([
        this.prisma.portefeuille.update({
          where: { id: walletId },
          data: { solde: wallet.solde },
        }),
        this.prisma.historiqueWallet.create({
          data: {
            walletId,
            typeOperation: 'DEPOT',
            montant: new Decimal(montant),
            soldeApres: wallet.solde,
          },
        }),
      ]);
      throw err;
    }
  }
}
