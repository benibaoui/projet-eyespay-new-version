import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Decimal } from '@prisma/client/runtime/library';
import { CreateBoutiqueDto } from './dto/create-boutique.dto';

@Injectable()
export class PortefeuilleService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    utilisateurId: string;
    devise: string;
    plafondEnvoi?: number;
    plafondRetrait?: number;
  }) {
    const utilisateur = await this.prisma.utilisateur.findUnique({
      where: { id: data.utilisateurId },
    });

    if (!utilisateur) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    const existing = await this.prisma.portefeuille.findUnique({
      where: { utilisateurId: data.utilisateurId },
    });
    if (existing) {
      throw new BadRequestException(
        'Portefeuille déjà existant pour cet utilisateur',
      );
    }

    return this.prisma.portefeuille.create({
      data: {
        utilisateurId: data.utilisateurId,
        devise: data.devise,
        plafondEnvoi: new Decimal(data.plafondEnvoi ?? 0),
      },
    });
  }

  async findAll() {
    return this.prisma.portefeuille.findMany();
  }

  async findOne(id: string) {
    const portefeuille = await this.prisma.portefeuille.findUnique({
      where: { id },
    });

    if (!portefeuille) {
      throw new NotFoundException('Portefeuille non trouvé');
    }

    return portefeuille;
  }

  async findByUtilisateurId(utilisateurId: string) {
    const portefeuille = await this.prisma.portefeuille.findUnique({
      where: { utilisateurId },
    });

    if (!portefeuille) {
      throw new NotFoundException(
        'Portefeuille non trouvé pour cet utilisateur',
      );
    }

    return portefeuille;
  }

  async deposer(id: string, montant: number) {
    if (montant <= 0) {
      throw new BadRequestException('Le montant doit être positif');
    }

    const wallet = await this.prisma.portefeuille.findUnique({ where: { id } });
    if (!wallet) {
      throw new NotFoundException('Portefeuille non trouvé');
    }

    const nouveauSolde = wallet.solde.add(new Decimal(montant));

    const updatedWallet = await this.prisma.portefeuille.update({
      where: { id },
      data: { solde: nouveauSolde },
    });

    await this.prisma.historiqueWallet.create({
      data: {
        walletId: id,
        typeOperation: 'DEPOT',
        montant: new Decimal(montant),
        soldeApres: nouveauSolde,
      },
    });

    return updatedWallet;
  }

  async retirer(id: string, montant: number) {
    if (montant <= 0) {
      throw new BadRequestException('Le montant doit être positif');
    }

    const wallet = await this.prisma.portefeuille.findUnique({ where: { id } });
    if (!wallet) {
      throw new NotFoundException('Portefeuille non trouvé');
    }

    if (new Decimal(montant).greaterThan(wallet.solde)) {
      throw new BadRequestException('Solde insuffisant');
    }

    const nouveauSolde = wallet.solde.minus(new Decimal(montant));

    const updatedWallet = await this.prisma.portefeuille.update({
      where: { id },
      data: { solde: nouveauSolde },
    });

    await this.prisma.historiqueWallet.create({
      data: {
        walletId: id,
        typeOperation: 'RETRAIT',
        montant: new Decimal(montant),
        soldeApres: nouveauSolde,
      },
    });

    return updatedWallet;
  }

  async initierTransaction(data: {
    envoyeurId: string;
    recepteurId: string;
    montant: number;
    type: 'ENVOI' | 'PAIEMENT';
  }) {
    const envoyeur = await this.prisma.portefeuille.findUnique({
      where: { id: data.envoyeurId },
    });
    const recepteur = await this.prisma.portefeuille.findUnique({
      where: { id: data.recepteurId },
    });

    if (!envoyeur || !recepteur) {
      throw new NotFoundException('Envoyeur ou recepteur introuvable');
    }

    if (data.montant <= 0) {
      throw new BadRequestException('Le montant doit être positif');
    }

    if (data.envoyeurId === data.recepteurId) {
      throw new BadRequestException(
        "Vous ne pouvez pas vous envoyer de l'argent à vous-même",
      );
    }

    const montant = new Decimal(data.montant);
    const frais = montant.times(new Decimal(0.01)); // 1% de frais

    if (montant.plus(frais).greaterThan(envoyeur.solde)) {
      throw new BadRequestException(
        'Solde insuffisant pour initier la transaction',
      );
    }

    const nouveauSolde = envoyeur.solde.minus(montant.plus(frais));

    return this.prisma.transaction.create({
      data: {
        envoyeurId: data.envoyeurId,
        recepteurId: data.recepteurId,
        montant,
        frais,
        type: data.type,
        nouveauSolde,
      },
    });
  }

  async confirmerTransaction(id: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
    });
    if (!transaction) {
      throw new NotFoundException('Transaction non trouvée');
    }

    if (transaction.statut !== 'INITIE') {
      throw new BadRequestException('Transaction déjà confirmée ou annulée');
    }

    const envoyeur = await this.prisma.portefeuille.findUnique({
      where: { id: transaction.envoyeurId },
    });
    const recepteur = await this.prisma.portefeuille.findUnique({
      where: { id: transaction.recepteurId },
    });

    if (!envoyeur || !recepteur) {
      throw new NotFoundException(
        'Portefeuille envoyeur ou recepteur non trouvé',
      );
    }

    // Vérifier et mettre à jour le compteur mensuel pour les envois
    if (transaction.type === 'ENVOI') {
      await this.verifierEtMettreAJourPlafondMensuel(
        envoyeur.id,
        transaction.montant,
      );
    }

    const debit = transaction.montant.plus(transaction.frais);

    if (debit.greaterThan(envoyeur.solde)) {
      throw new BadRequestException(
        'Solde insuffisant pour confirmer la transaction',
      );
    }

    const newEnvoyeurSolde = envoyeur.solde.minus(debit);
    const newRecepteurSolde = recepteur.solde.plus(transaction.montant);

    await this.prisma.$transaction([
      this.prisma.portefeuille.update({
        where: { id: envoyeur.id },
        data: { solde: newEnvoyeurSolde },
      }),
      this.prisma.portefeuille.update({
        where: { id: recepteur.id },
        data: { solde: newRecepteurSolde },
      }),
      this.prisma.transaction.update({
        where: { id },
        data: {
          statut: 'CONFIRME',
          date: new Date(),
          nouveauSolde: newEnvoyeurSolde,
        },
      }),
      this.prisma.historiqueWallet.create({
        data: {
          walletId: envoyeur.id,
          typeOperation: 'ENVOI',
          montant: transaction.montant,
          soldeApres: newEnvoyeurSolde,
        },
      }),
      this.prisma.historiqueWallet.create({
        data: {
          walletId: recepteur.id,
          typeOperation: 'RECEPTION',
          montant: transaction.montant,
          soldeApres: newRecepteurSolde,
        },
      }),
    ]);

    return this.prisma.transaction.findUnique({ where: { id } });
  }

  private async verifierEtMettreAJourPlafondMensuel(
    walletId: string,
    montant: Decimal,
  ) {
    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: walletId },
    });
    if (!wallet) {
      throw new NotFoundException('Portefeuille non trouvé');
    }

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Vérifier si on est dans un nouveau mois
    let resetNeeded = false;
    if (!wallet.resetMoisDate) {
      resetNeeded = true;
    } else {
      const resetMonth = wallet.resetMoisDate.getMonth();
      const resetYear = wallet.resetMoisDate.getFullYear();
      if (resetMonth !== currentMonth || resetYear !== currentYear) {
        resetNeeded = true;
      }
    }

    let nouveauTotalEnvoiMois = wallet.totalEnvoiMois;
    if (resetNeeded) {
      nouveauTotalEnvoiMois = new Decimal(0);
    }

    // Vérifier si le nouveau total dépasse le plafond
    if (nouveauTotalEnvoiMois.add(montant).greaterThan(wallet.plafondEnvoi)) {
      throw new BadRequestException("Plafond mensuel d'envoi dépassé");
    }

    // Mettre à jour le portefeuille
    await this.prisma.portefeuille.update({
      where: { id: walletId },
      data: {
        totalEnvoiMois: nouveauTotalEnvoiMois.add(montant),
        resetMoisDate: resetNeeded ? now : wallet.resetMoisDate,
      },
    });
  }

  async annulerTransaction(id: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
    });
    if (!transaction) {
      throw new NotFoundException('Transaction non trouvée');
    }

    if (transaction.statut !== 'INITIE') {
      throw new BadRequestException(
        'Seules les transactions initiées peuvent être annulées',
      );
    }

    return this.prisma.transaction.update({
      where: { id },
      data: { statut: 'ANNULE', date: new Date() },
    });
  }

  async consulterHistorique(walletId: string) {
    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: walletId },
    });
    if (!wallet) {
      throw new NotFoundException('Portefeuille non trouvé');
    }

    return this.prisma.historiqueWallet.findMany({
      where: { walletId },
      orderBy: { date: 'desc' },
    });
  }

  async calculerTotal(transactionId: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id: transactionId },
      include: { lignes: true },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction non trouvée');
    }

    if (!transaction.lignes || transaction.lignes.length === 0) {
      return new Decimal(0);
    }

    return transaction.lignes
      .map((ligne) => ligne.sousTotal)
      .reduce((acc, curr) => acc.add(curr), new Decimal(0));
  }

  async getTotalTransactionsByStatut(
    walletId: string,
    statut: 'INITIE' | 'ANNULE',
  ) {
    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: walletId },
    });
    if (!wallet) {
      throw new NotFoundException('Portefeuille non trouvé');
    }

    const totalEnvoye = await this.prisma.transaction.aggregate({
      where: {
        statut,
        envoyeurId: walletId,
      },
      _sum: { montant: true },
    });

    const totalRecu = await this.prisma.transaction.aggregate({
      where: {
        statut,
        recepteurId: walletId,
      },
      _sum: { montant: true },
    });

    return {
      walletId,
      statut,
      totalEnvoye: totalEnvoye._sum.montant ?? new Decimal(0),
      totalRecu: totalRecu._sum.montant ?? new Decimal(0),
      grand_total: (totalEnvoye._sum.montant ?? new Decimal(0)).add(
        totalRecu._sum.montant ?? new Decimal(0),
      ),
    };
  }

  async listTransactionsByStatut(
    walletId: string,
    statut: 'INITIE' | 'ANNULE',
  ) {
    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: walletId },
    });
    if (!wallet) {
      throw new NotFoundException('Portefeuille non trouvé');
    }

    return this.prisma.transaction.findMany({
      where: {
        statut,
        OR: [{ envoyeurId: walletId }, { recepteurId: walletId }],
      },
      include: {
        envoyeur: true,
        recepteur: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  // Fenêtre d'annulation (1h) — alignée sur le design "Détail transaction".
  private static readonly CANCEL_WINDOW_MS = 60 * 60 * 1000;

  // Façonne une transaction pour l'UI (point de vue d'un wallet donné).
  private shapeTransaction(tx: any, walletId: string) {
    const isReceived = tx.recepteurId === walletId;
    const contrepartie = isReceived ? tx.envoyeur?.utilisateur : tx.recepteur?.utilisateur;
    const elapsed = Date.now() - new Date(tx.date).getTime();
    const annulable =
      tx.statut === 'INITIE' &&
      !isReceived &&
      elapsed < PortefeuilleService.CANCEL_WINDOW_MS;
    return {
      id: tx.id,
      type: tx.type, // ENVOI | PAIEMENT
      statut: tx.statut, // INITIE | CONFIRME | ANNULE
      sens: isReceived ? 'RECU' : 'ENVOYE',
      montant: Number(tx.montant),
      frais: Number(tx.frais),
      date: tx.date,
      reference: 'EYP-' + String(tx.id).replace(/-/g, '').slice(0, 7).toUpperCase(),
      contrepartie: contrepartie
        ? {
            id: contrepartie.id,
            nom: contrepartie.nom,
            telephone: contrepartie.telephone ?? null,
            photoProfil: contrepartie.photoProfil ?? null,
          }
        : null,
      annulable,
      // Secondes restantes dans la fenêtre d'annulation (0 si non annulable).
      secondesAnnulation: annulable
        ? Math.max(0, Math.round((PortefeuilleService.CANCEL_WINDOW_MS - elapsed) / 1000))
        : 0,
    };
  }

  // Toutes les transactions d'un wallet (envoyées + reçues), façonnées pour l'UI.
  async listTransactions(walletId: string) {
    const wallet = await this.prisma.portefeuille.findUnique({ where: { id: walletId } });
    if (!wallet) throw new NotFoundException('Portefeuille non trouvé');

    const txs = await this.prisma.transaction.findMany({
      where: { OR: [{ envoyeurId: walletId }, { recepteurId: walletId }] },
      include: {
        envoyeur: { include: { utilisateur: { select: { id: true, nom: true, telephone: true, photoProfil: true } } } },
        recepteur: { include: { utilisateur: { select: { id: true, nom: true, telephone: true, photoProfil: true } } } },
      },
      orderBy: { date: 'desc' },
    });
    return txs.map((t) => this.shapeTransaction(t, walletId));
  }

  // Détail d'une transaction, vue depuis le wallet `walletId` (envoyeur ou récepteur).
  async getTransactionDetail(id: string, walletId: string) {
    const tx = await this.prisma.transaction.findUnique({
      where: { id },
      include: {
        envoyeur: { include: { utilisateur: { select: { id: true, nom: true, telephone: true, photoProfil: true } } } },
        recepteur: { include: { utilisateur: { select: { id: true, nom: true, telephone: true, photoProfil: true } } } },
      },
    });
    if (!tx) throw new NotFoundException('Transaction non trouvée');
    if (tx.envoyeurId !== walletId && tx.recepteurId !== walletId) {
      throw new BadRequestException("Cette transaction ne vous concerne pas");
    }
    return this.shapeTransaction(tx, walletId);
  }

  async getWalletSummary(walletId: string) {
    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: walletId },
    });
    if (!wallet) {
      throw new NotFoundException('Portefeuille non trouvé');
    }

    const totalEnvoye = await this.prisma.transaction.aggregate({
      where: { envoyeurId: walletId, statut: 'CONFIRME' },
      _sum: { montant: true },
    });

    const totalRecu = await this.prisma.transaction.aggregate({
      where: { recepteurId: walletId, statut: 'CONFIRME' },
      _sum: { montant: true },
    });

    return {
      walletId,
      solde: wallet.solde,
      totalEnvoye: totalEnvoye._sum.montant ?? new Decimal(0),
      totalRecu: totalRecu._sum.montant ?? new Decimal(0),
    };
  }

  async ajouterLigne(
    transactionId: string,
    produitId: string,
    quantite: number,
    prixUnitaire: number,
  ) {
    if (quantite <= 0) {
      throw new BadRequestException('La quantité doit être positive');
    }
    if (prixUnitaire <= 0) {
      throw new BadRequestException('Le prix unitaire doit être positif');
    }

    const transaction = await this.prisma.transaction.findUnique({
      where: { id: transactionId },
      include: { lignes: true },
    });
    if (!transaction) {
      throw new NotFoundException('Transaction non trouvée');
    }

    const sousTotal = new Decimal(prixUnitaire).times(quantite);

    const createdLigne = await this.prisma.ligneTransaction.create({
      data: {
        transactionId,
        produitId,
        quantite,
        prixUnitaire: new Decimal(prixUnitaire),
        sousTotal,
      },
    });

    // Mettre à jour un montant totals chiffré sur Transaction
    const total = transaction.lignes
      .map((ligne) => ligne.sousTotal)
      .reduce((acc, curr) => acc.add(curr), new Decimal(0))
      .add(sousTotal);

    await this.prisma.transaction.update({
      where: { id: transactionId },
      data: { montant: total },
    });

    return createdLigne;
  }

  async createBoutique(data: CreateBoutiqueDto) {
    const proprietaire = await this.prisma.utilisateur.findUnique({
      where: { id: data.proprietaireId },
    });

    if (!proprietaire) {
      throw new NotFoundException('Propriétaire de boutique introuvable');
    }

    return this.prisma.boutique.create({
      data: {
        proprietaireId: data.proprietaireId,
        nomBoutique: data.nomBoutique,
        adresse: data.adresse,
        categorie: data.categorie,
        photoProfil: data.photoProfil,
        photoCouverture: data.photoCouverture,
        badges: [],
        noteGlobale: 0,
        statut: 'ACTIF',
      },
    });
  }

  async voirBoutique(id: string) {
    const boutique = await this.prisma.boutique.findUnique({ where: { id } });
    if (!boutique) {
      throw new NotFoundException('Boutique non trouvée');
    }
    return boutique;
  }

  async genererQRCode(boutiqueId: string) {
    const boutique = await this.prisma.boutique.findUnique({
      where: { id: boutiqueId },
    });
    if (!boutique) {
      throw new NotFoundException('Boutique non trouvée');
    }

    const generated = `QRCODE-${boutiqueId}-${Date.now()}`;

    await this.prisma.boutique.update({
      where: { id: boutiqueId },
      data: { qrCode: generated },
    });

    return {
      boutiqueId,
      qrCode: generated,
    };
  }

  async updateBoutique(
    id: string,
    data: {
      nomBoutique?: string;
      adresse?: string;
      categorie?: string;
      photoProfil?: string;
      photoCouverture?: string;
      badges?: string[];
      noteGlobale?: number;
      statut?: 'ACTIF' | 'INACTIF';
    },
  ) {
    const boutique = await this.prisma.boutique.findUnique({ where: { id } });
    if (!boutique) {
      throw new NotFoundException('Boutique non trouvée');
    }

    return this.prisma.boutique.update({
      where: { id },
      data: {
        nomBoutique: data.nomBoutique ?? boutique.nomBoutique,
        adresse: data.adresse ?? boutique.adresse,
        categorie: data.categorie ?? boutique.categorie,
        photoProfil: data.photoProfil ?? boutique.photoProfil,
        photoCouverture: data.photoCouverture ?? boutique.photoCouverture,
        badges: data.badges ?? boutique.badges,
        noteGlobale: data.noteGlobale ?? boutique.noteGlobale,
        statut: data.statut ?? boutique.statut,
      },
    });
  }

  async listBoutiques(categorie?: string) {
    const where = categorie ? { categorie } : {};
    return this.prisma.boutique.findMany({ where });
  }

  async ajouterProduit(a: {
    boutiqueId: string;
    nom: string;
    description: string;
    prix: number;
    stock: number;
    categorie: string;
  }) {
    const boutique = await this.prisma.boutique.findUnique({
      where: { id: a.boutiqueId },
    });
    if (!boutique) {
      throw new NotFoundException('Boutique non trouvée');
    }
    if (a.prix <= 0) {
      throw new BadRequestException('Prix doit être positif');
    }

    return this.prisma.produit.create({
      data: {
        boutiqueId: a.boutiqueId,
        nom: a.nom,
        description: a.description,
        prix: new Decimal(a.prix),
        stock: a.stock,
        categorie: a.categorie,
      },
    });
  }

  async getProduitsBoutique(boutiqueId: string) {
    const boutique = await this.prisma.boutique.findUnique({
      where: { id: boutiqueId },
    });
    if (!boutique) {
      throw new NotFoundException('Boutique non trouvée');
    }
    return this.prisma.produit.findMany({ where: { boutiqueId } });
  }

  async creerKyc(data: {
    utilisateurId: string;
    typeDocument: 'CNI' | 'PASSEPORT' | 'PERMIS';
    photoDocument: string;
    selfieVideo: string;
  }) {
    const utilisateur = await this.prisma.utilisateur.findUnique({
      where: { id: data.utilisateurId },
    });
    if (!utilisateur) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    const existing = await this.prisma.kYC.findUnique({
      where: { utilisateurId: data.utilisateurId },
    });
    if (existing) {
      throw new BadRequestException(
        'Demande KYC déjà existante pour cet utilisateur',
      );
    }

    return this.prisma.kYC.create({
      data: {
        utilisateurId: data.utilisateurId,
        typeDocument: data.typeDocument,
        photoDocument: data.photoDocument,
        selfieVideo: data.selfieVideo,
        statut: 'EN_ATTENTE',
        dateVerif: new Date(),
      },
    });
  }

  async validerKyc(id: string) {
    const kyc = await this.prisma.kYC.findUnique({ where: { id } });
    if (!kyc) {
      throw new NotFoundException('KYC non trouvé');
    }

    if (kyc.statut !== 'EN_ATTENTE') {
      throw new BadRequestException('KYC déjà traité');
    }

    // Mettre à jour le KYC et le plafond du portefeuille
    await this.prisma.$transaction([
      this.prisma.kYC.update({
        where: { id },
        data: {
          statut: 'VALIDE',
          dateVerif: new Date(),
        },
      }),
      this.prisma.portefeuille.update({
        where: { utilisateurId: kyc.utilisateurId },
        data: {
          plafondEnvoi: new Decimal(2000000), // Augmenter le plafond après KYC validé
        },
      }),
    ]);

    return this.prisma.kYC.findUnique({ where: { id } });
  }

  async rejeterKyc(id: string) {
    const kyc = await this.prisma.kYC.findUnique({ where: { id } });
    if (!kyc) {
      throw new NotFoundException('KYC non trouvé');
    }

    if (kyc.statut !== 'EN_ATTENTE') {
      throw new BadRequestException('KYC déjà traité');
    }

    return this.prisma.kYC.update({
      where: { id },
      data: {
        statut: 'REJETE',
        dateVerif: new Date(),
      },
    });
  }

  async getKycByUtilisateur(utilisateurId: string) {
    return this.prisma.kYC.findUnique({ where: { utilisateurId } });
  }

  async listKyc(filter?: {
    statut?: 'EN_ATTENTE' | 'VALIDE' | 'REJETE';
    page?: number;
    limit?: number;
  }) {
    const where: any = {};
    if (filter?.statut) {
      where.statut = filter.statut;
    }

    const page = filter?.page && filter.page > 0 ? filter.page : 1;
    const limit = filter?.limit && filter.limit > 0 ? filter.limit : 25;
    const skip = (page - 1) * limit;

    return this.prisma.kYC.findMany({
      where,
      skip,
      take: limit,
      orderBy: { dateVerif: 'desc' },
    });
  }

  async patchKyc(
    id: string,
    data: {
      photoDocument?: string;
      selfieVideo?: string;
      statut?: 'EN_ATTENTE' | 'VALIDE' | 'REJETE';
    },
  ) {
    const kyc = await this.prisma.kYC.findUnique({ where: { id } });
    if (!kyc) {
      throw new NotFoundException('KYC non trouvé');
    }

    return this.prisma.kYC.update({
      where: { id },
      data: {
        photoDocument: data.photoDocument ?? kyc.photoDocument,
        selfieVideo: data.selfieVideo ?? kyc.selfieVideo,
        statut: data.statut ?? kyc.statut,
        dateVerif: data.statut ? new Date() : kyc.dateVerif,
      },
    });
  }

  async createCommande(data: {
    acheteurId: string;
    vendeurId: string;
    montantTotal: number;
    dateLivraison?: Date;
    adresseLivraison: string;
  }) {
    if (data.montantTotal <= 0) {
      throw new BadRequestException('Le montant total doit être positif');
    }

    return this.prisma.commande.create({
      data: {
        acheteurId: data.acheteurId,
        vendeurId: data.vendeurId,
        montantTotal: new Decimal(data.montantTotal),
        dateLivraison: data.dateLivraison,
        adresseLivraison: data.adresseLivraison,
      },
    });
  }

  async confirmerCommande(id: string) {
    const commande = await this.prisma.commande.findUnique({ where: { id } });
    if (!commande) {
      throw new NotFoundException('Commande non trouvée');
    }

    if (commande.statutEscrow !== 'INITIE') {
      throw new BadRequestException('Commande déjà confirmée ou remboursée');
    }

    return this.prisma.commande.update({
      where: { id },
      data: { statutEscrow: 'CONFIRME' },
    });
  }

  async rembourserCommande(id: string) {
    const commande = await this.prisma.commande.findUnique({ where: { id } });
    if (!commande) {
      throw new NotFoundException('Commande non trouvée');
    }

    if (commande.statutEscrow !== 'INITIE') {
      throw new BadRequestException('Commande déjà confirmée ou remboursée');
    }

    return this.prisma.commande.update({
      where: { id },
      data: { statutEscrow: 'REMBOURSE' },
    });
  }
}
