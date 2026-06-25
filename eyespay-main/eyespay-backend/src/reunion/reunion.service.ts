import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Decimal } from '@prisma/client/runtime/library';

@Injectable()
export class ReunionService {
  constructor(private readonly prisma: PrismaService) {}

  async creer(data: {
    adminId: string;
    nom: string;
    montantCible: number;
    dateEcheance: string;
  }) {
    const admin = await this.prisma.utilisateur.findUnique({
      where: { id: data.adminId },
    });
    if (!admin) {
      throw new NotFoundException('Administrateur introuvable');
    }

    if (admin.typeCompte !== 'CLIENT') {
      throw new ForbiddenException(
        'Seuls les clients peuvent créer des réunions',
      );
    }

    return this.prisma.reunion.create({
      data: {
        adminId: data.adminId,
        nom: data.nom,
        montantCible: new Decimal(data.montantCible),
        montantCollecte: new Decimal(0),
        dateEcheance: new Date(data.dateEcheance),
        statut: 'INITIE',
        membres: [],
      },
    });
  }

  async inviter(id: string, membreId: string) {
    const reunion = await this.prisma.reunion.findUnique({ where: { id } });
    if (!reunion) {
      throw new NotFoundException('Réunion introuvable');
    }

    if (reunion.statut === 'CLOTURE') {
      throw new BadRequestException(
        'Impossible d inviter un membre à une réunion clôturée',
      );
    }

    const member = await this.prisma.utilisateur.findUnique({
      where: { id: membreId },
    });
    if (!member) {
      throw new NotFoundException('Membre introuvable');
    }

    if (member.typeCompte === 'VENDEUR') {
      throw new BadRequestException(
        'Impossible d inviter un vendeur à la réunion',
      );
    }

    if (reunion.membres.includes(membreId)) {
      throw new BadRequestException('Membre déjà invité');
    }

    return this.prisma.reunion.update({
      where: { id },
      data: {
        membres: { push: membreId },
      },
    });
  }

  async cloturer(id: string) {
    const reunion = await this.prisma.reunion.findUnique({ where: { id } });
    if (!reunion) {
      throw new NotFoundException('Réunion introuvable');
    }

    if (reunion.statut === 'CLOTURE') {
      throw new BadRequestException('Réunion déjà clôturée');
    }

    return this.prisma.reunion.update({
      where: { id },
      data: {
        statut: 'CLOTURE',
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.reunion.findMany({
      where: {
        OR: [
          { adminId: userId },
          { membres: { has: userId } },
        ],
      },
      select: {
        id: true,
        nom: true,
        statut: true,
        montantCible: true,
        montantCollecte: true,
        dateEcheance: true,
      },
    })
  }

  async findAll() {
    return this.prisma.reunion.findMany({
      include: {
        admin: {
          select: {
            id: true,
            nom: true,
            email: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const reunion = await this.prisma.reunion.findUnique({
      where: { id },
      include: {
        admin: {
          select: {
            id: true,
            nom: true,
            email: true,
          },
        },
      },
    });

    if (!reunion) {
      throw new NotFoundException('Réunion introuvable');
    }

    return reunion;
  }
}
