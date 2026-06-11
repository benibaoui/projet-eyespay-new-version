import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateBoutiqueDto } from './dto/update-boutique.dto';
import { CreateProduitDto } from './dto/create-produit.dto';
import { UpdateProduitDto } from './dto/update-produit.dto';
import { saveBase64 } from '../common/upload.util';

const boutiqueInclude = {
  proprietaire: { select: { id: true, nom: true, email: true } },
  _count: { select: { avisClients: true, produits: true } },
  produits: {
    select: { id: true, nom: true, description: true, prix: true, stock: true, categorie: true, photo: true, hue: true },
    orderBy: { nom: 'asc' as const },
  },
};

@Injectable()
export class BoutiquesService {
  constructor(private prisma: PrismaService) {}

  // Calcule la note moyenne réelle + nb d'avis à partir des AvisClient.
  private async statsAvis(boutiqueId: string) {
    const agg = await this.prisma.avisClient.aggregate({
      where: { boutiqueId },
      _avg: { note: true },
      _count: true,
    });
    return {
      note: agg._avg.note ? Math.round(agg._avg.note * 10) / 10 : 0,
      nbAvis: agg._count,
    };
  }

  // Enrichit une boutique avec sa note réelle (avis) sans casser noteGlobale stockée.
  private async enrichir<T extends { id: string; noteGlobale: number }>(b: T) {
    const { note, nbAvis } = await this.statsAvis(b.id);
    return { ...b, noteReelle: nbAvis > 0 ? note : b.noteGlobale, nbAvis };
  }

  async findAll() {
    const boutiques = await this.prisma.boutique.findMany({
      include: boutiqueInclude,
      orderBy: { noteGlobale: 'desc' },
    });
    return Promise.all(boutiques.map((b) => this.enrichir(b)));
  }

  async findOne(id: string) {
    const boutique = await this.prisma.boutique.findUnique({
      where: { id },
      include: boutiqueInclude,
    });
    if (!boutique) throw new NotFoundException(`Boutique ${id} introuvable`);
    return this.enrichir(boutique);
  }

  // Avis publiés sur une boutique, avec l'auteur + compteurs sociaux.
  // `me` (optionnel) = utilisateur courant, pour indiquer s'il a aimé.
  async getAvis(boutiqueId: string, me?: string) {
    const exists = await this.prisma.boutique.findUnique({ where: { id: boutiqueId }, select: { id: true } });
    if (!exists) throw new NotFoundException(`Boutique ${boutiqueId} introuvable`);
    const avis = await this.prisma.avisClient.findMany({
      where: { boutiqueId },
      orderBy: { dateAvis: 'desc' },
      include: {
        utilisateur: { select: { id: true, nom: true, photoProfil: true, identifiantEyespay: true } },
        _count: { select: { likes: true, commentaires: true } },
        ...(me
          ? { likes: { where: { utilisateurId: me }, select: { id: true } } }
          : {}),
      },
    });
    return avis.map((a: any) => ({
      ...a,
      nbLikes: a._count?.likes ?? 0,
      nbCommentaires: a._count?.commentaires ?? 0,
      likedByMe: Array.isArray(a.likes) ? a.likes.length > 0 : false,
      likes: undefined,
      _count: undefined,
    }));
  }

  async update(id: string, dto: UpdateBoutiqueDto) {
    await this.findOne(id);
    return this.prisma.boutique.update({
      where: { id },
      data: {
        ...(dto.noteGlobale !== undefined && { noteGlobale: dto.noteGlobale }),
        ...(dto.badges !== undefined && { badges: dto.badges }),
        ...(dto.statut !== undefined && { statut: dto.statut as any }),
        ...(dto.nomBoutique !== undefined && { nomBoutique: dto.nomBoutique }),
        ...(dto.adresse !== undefined && { adresse: dto.adresse }),
        ...(dto.categorie !== undefined && { categorie: dto.categorie }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.photoProfil !== undefined && { photoProfil: saveBase64(dto.photoProfil, 'boutiques', 'profil') ?? '' }),
        ...(dto.photoCouverture !== undefined && { photoCouverture: saveBase64(dto.photoCouverture, 'boutiques', 'cover') ?? '' }),
      },
      include: boutiqueInclude,
    });
  }

  async delete(id: string) {
    await this.prisma.boutique.findUnique({ where: { id }, select: { id: true } });
    return this.prisma.boutique.delete({ where: { id } });
  }

  async getProduits(boutiqueId: string) {
    const exists = await this.prisma.boutique.findUnique({ where: { id: boutiqueId }, select: { id: true } });
    if (!exists) throw new NotFoundException(`Boutique ${boutiqueId} introuvable`);
    return this.prisma.produit.findMany({
      where: { boutiqueId },
      orderBy: { nom: 'asc' },
    });
  }

  async createProduit(boutiqueId: string, dto: CreateProduitDto) {
    const exists = await this.prisma.boutique.findUnique({ where: { id: boutiqueId }, select: { id: true } });
    if (!exists) throw new NotFoundException(`Boutique ${boutiqueId} introuvable`);
    return this.prisma.produit.create({
      data: {
        boutiqueId,
        nom: dto.nom,
        description: dto.description,
        prix: dto.prix,
        stock: dto.stock,
        categorie: dto.categorie,
        photo: saveBase64(dto.photo, 'produits', 'produit'),
        hue: dto.hue ?? null,
      },
    });
  }

  async updateProduit(boutiqueId: string, produitId: string, dto: UpdateProduitDto) {
    const produit = await this.prisma.produit.findFirst({
      where: { id: produitId, boutiqueId },
    });
    if (!produit) throw new NotFoundException(`Produit ${produitId} introuvable`);
    return this.prisma.produit.update({
      where: { id: produitId },
      data: {
        ...(dto.nom !== undefined && { nom: dto.nom }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.prix !== undefined && { prix: dto.prix }),
        ...(dto.stock !== undefined && { stock: dto.stock }),
        ...(dto.categorie !== undefined && { categorie: dto.categorie }),
        ...(dto.photo !== undefined && { photo: saveBase64(dto.photo, 'produits', 'produit') }),
        ...(dto.hue !== undefined && { hue: dto.hue }),
      },
    });
  }

  async deleteProduit(boutiqueId: string, produitId: string) {
    const produit = await this.prisma.produit.findFirst({
      where: { id: produitId, boutiqueId },
    });
    if (!produit) throw new NotFoundException(`Produit ${produitId} introuvable`);
    return this.prisma.produit.delete({ where: { id: produitId } });
  }

  async getStats() {
    const [total, actives, inactives, avgNote] = await Promise.all([
      this.prisma.boutique.count(),
      this.prisma.boutique.count({ where: { statut: 'ACTIF' } }),
      this.prisma.boutique.count({ where: { statut: 'INACTIF' } }),
      this.prisma.boutique.aggregate({ _avg: { noteGlobale: true } }),
    ]);
    return {
      total,
      actives,
      inactives,
      noteGlobale: Math.round((avgNote._avg.noteGlobale ?? 0) * 10) / 10,
    };
  }
}
