import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async envoyer(data: CreateNotificationDto) {
    const utilisateur = await this.prisma.utilisateur.findUnique({
      where: { id: data.utilisateurId },
    });

    if (!utilisateur) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    return this.prisma.notification.create({
      data: {
        utilisateurId: data.utilisateurId,
        type: data.type,
        message: data.message,
        lue: data.lue,
        entiteId: data.entiteId,
        dateEnvoi: new Date(data.dateEnvoi),
      },
    });
  }

  async marquerLue(id: string) {
    const notification = await this.prisma.notification.findUnique({
      where: { id },
    });

    if (!notification) {
      throw new NotFoundException('Notification introuvable');
    }

    return this.prisma.notification.update({
      where: { id },
      data: {
        lue: true,
      },
    });
  }
}
