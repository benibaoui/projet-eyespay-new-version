import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAvisClientDto } from './dto/create-avis-client.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class AvisClientService {
  constructor(private readonly prisma: PrismaService) {}

  // Paiements (transactions PAIEMENT confirmées) de l'utilisateur vers une boutique,
  // éligibles à un avis vérifié. Indique si un avis a déjà été publié.
  async paiementsEligibles(utilisateurId: string) {
    const utilisateur = await this.prisma.utilisateur.findUnique({
      where: { id: utilisateurId },
      select: { id: true, portefeuille: { select: { id: true } } },
    });
    if (!utilisateur) throw new NotFoundException('Utilisateur introuvable');
    const monWallet = utilisateur.portefeuille?.id;
    if (!monWallet) return [];

    // Boutiques indexées par le portefeuille de leur propriétaire (récepteur du paiement).
    const boutiques = await this.prisma.boutique.findMany({
      include: { proprietaire: { select: { portefeuille: { select: { id: true } } } } },
    });
    const boutiqueParWallet = new Map<string, (typeof boutiques)[number]>();
    for (const b of boutiques) {
      const wid = b.proprietaire?.portefeuille?.id;
      if (wid) boutiqueParWallet.set(wid, b);
    }

    // Mes paiements confirmés vers l'un de ces portefeuilles-boutiques.
    const paiements = await this.prisma.transaction.findMany({
      where: {
        envoyeurId: monWallet,
        type: 'PAIEMENT',
        statut: 'CONFIRME',
        recepteurId: { in: [...boutiqueParWallet.keys()] },
      },
      orderBy: { date: 'desc' },
    });

    // Transactions déjà notées par cet utilisateur.
    const avisExistants = await this.prisma.avisClient.findMany({
      where: { utilisateurId, transactionId: { in: paiements.map((p) => p.id) } },
      select: { transactionId: true },
    });
    const dejaNote = new Set(avisExistants.map((a) => a.transactionId));

    return paiements.map((p) => {
      const b = boutiqueParWallet.get(p.recepteurId)!;
      return {
        transactionId: p.id,
        montant: Number(p.montant),
        date: p.date,
        dejaNote: dejaNote.has(p.id),
        boutique: {
          id: b.id,
          nom: b.nomBoutique,
          categorie: b.categorie,
          hue: b.hue ?? null,
          photo: b.photoProfil || null,
          verifie: !!b.verifie,
        },
      };
    });
  }

  async publier(data: CreateAvisClientDto) {
    const utilisateur = await this.prisma.utilisateur.findUnique({
      where: { id: data.utilisateurId },
    });
    if (!utilisateur) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    const boutique = await this.prisma.boutique.findUnique({
      where: { id: data.boutiqueId },
    });
    if (!boutique) {
      throw new NotFoundException('Boutique introuvable');
    }

    const transaction = await this.prisma.transaction.findUnique({
      where: { id: data.transactionId },
      include: { envoyeur: { select: { utilisateurId: true } } },
    });
    if (!transaction) {
      throw new NotFoundException('Transaction introuvable');
    }

    if (transaction.statut !== 'CONFIRME') {
      throw new BadRequestException(
        'Seules les transactions confirmées peuvent recevoir un avis',
      );
    }

    // La transaction doit appartenir à l'auteur de l'avis (anti-fraude).
    if (transaction.envoyeur?.utilisateurId !== data.utilisateurId) {
      throw new BadRequestException(
        'Vous ne pouvez noter que vos propres paiements',
      );
    }

    if (data.note < 1 || data.note > 5) {
      throw new BadRequestException('La note doit être comprise entre 1 et 5');
    }

    // Un seul avis par transaction.
    const existant = await this.prisma.avisClient.findFirst({
      where: { utilisateurId: data.utilisateurId, transactionId: data.transactionId },
    });
    if (existant) {
      throw new BadRequestException('Vous avez déjà publié un avis pour cet achat');
    }

    // Handle base64 encoded files
    let photoPath = data.photo;
    let videoPath = data.video;

    if (data.photo && this.isBase64DataUrl(data.photo)) {
      photoPath = await this.saveBase64File(data.photo, 'photo');
    }

    if (data.video && this.isBase64DataUrl(data.video)) {
      videoPath = await this.saveBase64File(data.video, 'video');
    }

    const avis = await this.prisma.avisClient.create({
      data: {
        utilisateurId: data.utilisateurId,
        boutiqueId:    data.boutiqueId,
        transactionId: data.transactionId,
        note:          data.note,
        commentaire:   data.commentaire,
        tags:          data.tags ?? [],
        photo:         photoPath ?? null,
        video:         videoPath ?? null,
        // Avis lié à un paiement confirmé → vérifié d'office (idéologie "pas de faux avis").
        verifie:       true,
        dateAvis:      data.dateAvis ? new Date(data.dateAvis) : new Date(),
      } as any,
    });

    // Recalcule la note globale de la boutique à partir de tous ses avis.
    const agg = await this.prisma.avisClient.aggregate({
      where: { boutiqueId: data.boutiqueId },
      _avg: { note: true },
    });
    await this.prisma.boutique.update({
      where: { id: data.boutiqueId },
      data: { noteGlobale: Math.round((agg._avg.note ?? data.note) * 10) / 10 },
    });

    return avis;
  }

  // Like / unlike d'un avis par un utilisateur. Renvoie le nouvel état.
  async toggleLike(avisId: string, utilisateurId: string) {
    const avis = await this.prisma.avisClient.findUnique({ where: { id: avisId }, select: { id: true } });
    if (!avis) throw new NotFoundException('Avis introuvable');

    const existant = await this.prisma.likeAvis.findUnique({
      where: { avisId_utilisateurId: { avisId, utilisateurId } },
    });
    if (existant) {
      await this.prisma.likeAvis.delete({ where: { id: existant.id } });
    } else {
      await this.prisma.likeAvis.create({ data: { avisId, utilisateurId } });
    }
    const nbLikes = await this.prisma.likeAvis.count({ where: { avisId } });
    return { liked: !existant, nbLikes };
  }

  // Liste des commentaires d'un avis (avec l'auteur).
  async getCommentaires(avisId: string) {
    return this.prisma.commentaireAvis.findMany({
      where: { avisId },
      orderBy: { createdAt: 'asc' },
      include: {
        utilisateur: { select: { id: true, nom: true, photoProfil: true } },
      },
    });
  }

  // Ajoute un commentaire sous un avis.
  async addCommentaire(avisId: string, utilisateurId: string, contenu: string) {
    const texte = (contenu || '').trim();
    if (!texte) throw new BadRequestException('Commentaire vide');
    const avis = await this.prisma.avisClient.findUnique({ where: { id: avisId }, select: { id: true } });
    if (!avis) throw new NotFoundException('Avis introuvable');

    return this.prisma.commentaireAvis.create({
      data: { avisId, utilisateurId, contenu: texte },
      include: { utilisateur: { select: { id: true, nom: true, photoProfil: true } } },
    });
  }

  async signaler(id: string) {
    const avisClient = await this.prisma.avisClient.findUnique({
      where: { id },
    });

    if (!avisClient) {
      throw new NotFoundException('Avis client non trouvé');
    }

    return this.prisma.avisClient.update({
      where: { id },
      data: {
        verifie: false,
      },
    });
  }

  private isBase64DataUrl(dataUrl: string): boolean {
    return dataUrl.startsWith('data:');
  }

  private async saveBase64File(
    dataUrl: string,
    type: 'photo' | 'video',
  ): Promise<string> {
    const uploadDir = path.join(process.cwd(), 'uploads', 'avis-client');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Extract base64 data
    const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches) {
      throw new BadRequestException('Format de fichier invalide');
    }

    const mimeType = matches[1];
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, 'base64');

    // Determine file extension
    let extension = 'bin';
    if (mimeType.startsWith('image/')) {
      extension = mimeType.split('/')[1];
    } else if (mimeType.startsWith('video/')) {
      extension = mimeType.split('/')[1];
    }

    const fileName = `${Date.now()}-${type}.${extension}`;
    const filePath = path.join(uploadDir, fileName);

    fs.writeFileSync(filePath, buffer);

    // Return relative path
    return `/uploads/avis-client/${fileName}`;
  }
}
