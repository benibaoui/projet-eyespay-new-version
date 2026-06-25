import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'; // ✅ chemin corrigé
import * as bcrypt from 'bcrypt';

type TypeCompte = 'client' | 'vendeur' | 'admin';

function normalizeTypeCompte(value?: string): 'CLIENT' | 'VENDEUR' | 'ADMIN' {
  if (!value) return 'CLIENT';

  const normalized = value.toLowerCase();

  if (normalized === 'vendeur') return 'VENDEUR';
  if (normalized === 'client') return 'CLIENT';
  if (normalized === 'admin') return 'ADMIN';

  throw new BadRequestException(
    'typeCompte doit être client, vendeur ou admin',
  );
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // ✅ CREATE
  async create(data: {
    nom: string;
    email: string;
    telephone: string;
    motDePasse: string;
    typeCompte?: TypeCompte;
  }) {
    // Vérification email
    const existingEmail = await this.prisma.utilisateur.findUnique({
      where: { email: data.email },
    });

    if (existingEmail) {
      throw new ConflictException('Email déjà utilisé');
    }

    // Vérification téléphone
    const existingPhone = await this.prisma.utilisateur.findUnique({
      where: { telephone: data.telephone },
    });

    if (existingPhone) {
      throw new ConflictException('Téléphone déjà utilisé');
    }

    // Hash mot de passe
    const hashedPassword = await bcrypt.hash(data.motDePasse, 10);

    const createdUser = await this.prisma.utilisateur.create({
      data: {
        nom: data.nom,
        email: data.email,
        telephone: data.telephone,
        motDePasse: hashedPassword,
        typeCompte: normalizeTypeCompte(data.typeCompte),
      },
    });

    let portefeuille: any = null;
    if (createdUser.typeCompte !== 'ADMIN') {
      portefeuille = await this.prisma.portefeuille.create({
        data: {
          utilisateurId: createdUser.id,
          devise: 'FCFA',
          solde: 0,
          plafondEnvoi: 200000,
        },
      });
    }

    return {
      id: createdUser.id,
      nom: createdUser.nom,
      email: createdUser.email,
      telephone: createdUser.telephone,
      typeCompte: createdUser.typeCompte,
      statut: createdUser.statut,
      createdAt: createdUser.createdAt,
      portefeuille,
    };
  }

  // ✅ FIND BY PHONE
  async findByPhone(telephone: string) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { telephone },
      select: {
        id: true,
        nom: true,
        email: true,
        telephone: true,
        typeCompte: true,
        statut: true,
        portefeuille: true,
      },
    });
    if (!user) throw new NotFoundException('Aucun compte EyesPay avec ce numéro');
    return user;
  }

  // ✅ FIND ALL — supporte une recherche réelle par nom, téléphone ou
  // identifiant Eyespay. Sans `search`, renvoie tous les utilisateurs.
  async findAll(search?: string) {
    const select = {
      id: true,
      nom: true,
      email: true,
      telephone: true,
      identifiantEyespay: true,
      derniereConnexion: true,
      photoProfil: true,
      typeCompte: true,
      statut: true,
      createdAt: true,
      portefeuille: true,
    } as const;

    const q = (search || '').trim();
    if (!q) {
      return this.prisma.utilisateur.findMany({ select, take: 30 });
    }

    // Normalisation pour les recherches numériques (téléphone / identifiant) :
    // on retire espaces, tirets et le préfixe "EYP".
    const qNum = q.replace(/[\s\-]/g, '').replace(/^EYP/i, '');

    return this.prisma.utilisateur.findMany({
      where: {
        OR: [
          { nom: { contains: q, mode: 'insensitive' } },
          { telephone: { contains: qNum } },
          { identifiantEyespay: { contains: qNum, mode: 'insensitive' } },
        ],
      },
      select,
      take: 30,
    });
  }

  // ✅ FIND ONE
  async findOne(id: string) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { id },
      select: {
        id: true, nom: true, email: true, telephone: true,
        photoProfil: true, typeCompte: true, statut: true,
        createdAt: true, portefeuille: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    return user;
  }

  // ✅ UPDATE PHOTO
  async updatePhoto(id: string, photoUrl: string) {
    const user = await this.prisma.utilisateur.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Utilisateur non trouvé');

    return this.prisma.utilisateur.update({
      where: { id },
      data: { photoProfil: photoUrl },
      select: {
        id: true, nom: true, email: true, telephone: true,
        photoProfil: true, typeCompte: true, statut: true, createdAt: true,
      },
    });
  }

  // ✅ UPDATE
  async update(
    id: string,
    data: {
      nom?: string;
      email?: string;
      telephone?: string;
      typeCompte?: TypeCompte;
    },
  ) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    // Vérif email unique
    if (data.email) {
      const emailUsed = await this.prisma.utilisateur.findUnique({
        where: { email: data.email },
      });

      if (emailUsed && emailUsed.id !== id) {
        throw new ConflictException('Email déjà utilisé');
      }
    }

    // Vérif téléphone unique
    if (data.telephone) {
      const phoneUsed = await this.prisma.utilisateur.findUnique({
        where: { telephone: data.telephone },
      });

      if (phoneUsed && phoneUsed.id !== id) {
        throw new ConflictException('Téléphone déjà utilisé');
      }
    }

    return this.prisma.utilisateur.update({
      where: { id },
      data: {
        nom: data.nom,
        email: data.email,
        telephone: data.telephone,
        typeCompte:
          data.typeCompte !== undefined
            ? normalizeTypeCompte(data.typeCompte)
            : undefined,
      },
      select: {
        id: true, nom: true, email: true, telephone: true,
        photoProfil: true, typeCompte: true, statut: true, createdAt: true,
      },
    });
  }

  // ✅ GET PROFILE (ui_mode, onboarding, is_new_user)
  async getProfile(id: string) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { id },
      select: { id: true, metaApp: true },
    });
    if (!user) throw new NotFoundException('Utilisateur non trouvé');

    const meta = (user.metaApp as Record<string, any>) ?? {};
    const onboarding = (meta.onboarding as Record<string, boolean>) ?? {};
    const completedCount = [
      onboarding.done_depot,
      onboarding.done_kyc || onboarding.skipped_kyc,
      onboarding.done_tontine || onboarding.skipped_tontine,
    ].filter(Boolean).length;

    return {
      ui_mode:    meta.ui_mode ?? null,
      ui_chosen:  Boolean(meta.ui_chosen),
      onboarding,
      is_new_user: completedCount < 2,
    };
  }

  // ✅ SAVE PROFILE (patch partiel — ne remplace que les clés envoyées)
  async saveProfile(
    id: string,
    data: {
      ui_mode?: string;
      ui_chosen?: boolean;
      onboarding?: Record<string, boolean>;
    },
  ) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { id },
      select: { id: true, metaApp: true },
    });
    if (!user) throw new NotFoundException('Utilisateur non trouvé');

    const current = (user.metaApp as Record<string, any>) ?? {};
    const merged: Record<string, any> = { ...current };

    if (data.ui_mode   !== undefined) merged.ui_mode  = data.ui_mode;
    if (data.ui_chosen !== undefined) merged.ui_chosen = data.ui_chosen;
    if (data.onboarding) {
      merged.onboarding = { ...(current.onboarding ?? {}), ...data.onboarding };
    }

    await this.prisma.utilisateur.update({
      where: { id },
      data: { metaApp: merged },
    });

    const onboarding = (merged.onboarding as Record<string, boolean>) ?? {};
    const completedCount = [
      onboarding.done_depot,
      onboarding.done_kyc || onboarding.skipped_kyc,
      onboarding.done_tontine || onboarding.skipped_tontine,
    ].filter(Boolean).length;

    return {
      ui_mode:    merged.ui_mode ?? null,
      ui_chosen:  Boolean(merged.ui_chosen),
      onboarding,
      is_new_user: completedCount < 2,
    };
  }

  // ✅ DELETE
  async remove(id: string) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    await this.prisma.utilisateur.delete({
      where: { id },
    });

    return { message: 'Utilisateur supprimé avec succès' };
  }
}
