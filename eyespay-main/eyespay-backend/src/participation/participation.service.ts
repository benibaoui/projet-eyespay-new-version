import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ParticipationService {
  constructor(private readonly prisma: PrismaService) {}

  async payer(id: string) {
    const participation = await this.prisma.participation.findUnique({
      where: { id },
    });
    if (!participation) {
      throw new NotFoundException('Participation introuvable');
    }
    if (participation.statut === 'PAYE') {
      throw new BadRequestException('Participation déjà payée');
    }

    return this.prisma.participation.update({
      where: { id },
      data: {
        statut: 'PAYE',
      },
    });
  }

  async annuler(id: string) {
    const participation = await this.prisma.participation.findUnique({
      where: { id },
    });
    if (!participation) {
      throw new NotFoundException('Participation introuvable');
    }
    if (participation.statut === 'ANNULE') {
      throw new BadRequestException('Participation déjà annulée');
    }

    return this.prisma.participation.update({
      where: { id },
      data: {
        statut: 'ANNULE',
      },
    });
  }
}
