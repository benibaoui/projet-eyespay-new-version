import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLitigeDto } from './dto/create-litige.dto';
import { CreateMessageLitigeDto } from './dto/create-message-litige.dto';
import { DecisionLitigeDto, TypeDecision } from './dto/decision-litige.dto';
import { Decimal } from '@prisma/client/runtime/library';

interface AuthUser {
  id: string;
  typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN';
}

const DELAI_OUVERTURE_LITIGE = 7;
const DELAI_REPONSE_VENDEUR = 48;
const MAX_AVERTISSEMENTS = 3;
const MONTANT_MIN_LITIGE = 1000;

@Injectable()
export class LitigesService {
  constructor(private readonly prisma: PrismaService) {}

  private isFinalStatut(statut: string) {
    return ['RESOLU_ACHETEUR', 'RESOLU_VENDEUR', 'FERME'].includes(statut);
  }

  private getReferenceDate(commande: {
    dateLivraison?: Date | null;
    dateCommande: Date;
  }) {
    return commande.dateLivraison ?? commande.dateCommande;
  }

  async create(data: CreateLitigeDto, userId: string) {
    const commande = await this.prisma.commande.findUnique({
      where: { id: data.commandeId },
    });
    if (!commande) {
      throw new NotFoundException('Commande introuvable');
    }

    if (commande.acheteurId !== userId) {
      throw new ForbiddenException(
        "Seul l'acheteur peut ouvrir un litige pour cette commande",
      );
    }

    if (new Decimal(commande.montantTotal).lessThan(MONTANT_MIN_LITIGE)) {
      throw new BadRequestException(
        `Le montant minimum pour ouvrir un litige est de ${MONTANT_MIN_LITIGE} FCFA`,
      );
    }

    if (commande.statutEscrow !== 'INITIE') {
      throw new BadRequestException(
        'Litige impossible sur une commande déjà traitée',
      );
    }

    const referenceDate = this.getReferenceDate(commande);
    const delayInDays =
      (Date.now() - referenceDate.getTime()) / (1000 * 60 * 60 * 24);
    if (delayInDays > DELAI_OUVERTURE_LITIGE) {
      throw new BadRequestException(
        'Le délai pour ouvrir un litige est dépassé',
      );
    }

    const existingLitige = await this.prisma.litige.findUnique({
      where: { commandeId: data.commandeId },
    });
    if (existingLitige) {
      throw new BadRequestException(
        'Un litige existe déjà pour cette commande',
      );
    }

    return this.prisma.litige.create({
      data: {
        commandeId: data.commandeId,
        acheteurId: userId,
        vendeurId: commande.vendeurId,
        montant: new Decimal(commande.montantTotal),
        motif: data.motif,
        description: data.description,
        preuves: data.preuves,
        statut: 'OUVERT',
      },
    });
  }

  async findAll(user: AuthUser) {
    const where: any = {};
    if (user.typeCompte !== 'ADMIN') {
      where.OR = [{ acheteurId: user.id }, { vendeurId: user.id }];
    }

    return this.prisma.litige.findMany({
      where,
      orderBy: { dateOuverture: 'desc' },
    });
  }

  async findOne(id: string, user: AuthUser) {
    const litige = await this.prisma.litige.findUnique({
      where: { id },
      include: { messages: true },
    });

    if (!litige) {
      throw new NotFoundException('Litige introuvable');
    }

    if (
      user.typeCompte !== 'ADMIN' &&
      user.id !== litige.acheteurId &&
      user.id !== litige.vendeurId
    ) {
      throw new ForbiddenException('Accès interdit à ce litige');
    }

    return litige;
  }

  async addMessage(id: string, data: CreateMessageLitigeDto, user: AuthUser) {
    const litige = await this.prisma.litige.findUnique({ where: { id } });
    if (!litige) {
      throw new NotFoundException('Litige introuvable');
    }

    if (this.isFinalStatut(litige.statut)) {
      throw new BadRequestException(
        "Impossible d'ajouter un message à un litige clos",
      );
    }

    const isAcheteur = user.id === litige.acheteurId;
    const isVendeur = user.id === litige.vendeurId;
    const isAdmin = user.typeCompte === 'ADMIN';

    if (!isAcheteur && !isVendeur && !isAdmin) {
      throw new ForbiddenException('Vous ne pouvez pas répondre à ce litige');
    }

    const updateData: any = {};
    if (isAdmin && litige.statut === 'OUVERT') {
      updateData.statut = 'EN_INSTRUCTION';
    }

    if (Object.keys(updateData).length) {
      await this.prisma.litige.update({ where: { id }, data: updateData });
    }

    return this.prisma.messageLitige.create({
      data: {
        litigeId: id,
        auteurId: user.id,
        message: data.message,
        isAdmin,
      },
    });
  }

  async decision(id: string, data: DecisionLitigeDto, adminId: string) {
    const litige = await this.prisma.litige.findUnique({ where: { id } });
    if (!litige) {
      throw new NotFoundException('Litige introuvable');
    }

    if (this.isFinalStatut(litige.statut)) {
      throw new BadRequestException('Litige déjà résolu ou fermé');
    }

    const statut =
      data.decision === TypeDecision.REMBOURSER_ACHETEUR
        ? 'RESOLU_ACHETEUR'
        : data.decision === TypeDecision.LIBERER_VENDEUR
          ? 'RESOLU_VENDEUR'
          : 'FERME';

    const commandeUpdate: any = {};
    if (data.decision === TypeDecision.REMBOURSER_ACHETEUR) {
      commandeUpdate.statutEscrow = 'REMBOURSE';
    } else if (data.decision === TypeDecision.LIBERER_VENDEUR) {
      commandeUpdate.statutEscrow = 'CONFIRME';
    }

    await this.prisma.$transaction([
      this.prisma.litige.update({
        where: { id },
        data: {
          statut,
          decision: data.decision,
          noteAdmin: data.noteAdmin,
          adminId,
          dateResolution: new Date(),
        },
      }),
      ...(Object.keys(commandeUpdate).length
        ? [
            this.prisma.commande.update({
              where: { id: litige.commandeId },
              data: commandeUpdate,
            }),
          ]
        : []),
    ]);

    return this.prisma.litige.findUnique({
      where: { id },
      include: { messages: true },
    });
  }
}
