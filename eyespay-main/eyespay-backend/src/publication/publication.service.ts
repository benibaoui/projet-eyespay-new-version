import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePublicationDto } from './dto/create-publication.dto';

@Injectable()
export class PublicationService {
  constructor(private readonly prisma: PrismaService) {}

  async publier(data: CreatePublicationDto) {
    const auteur = await this.prisma.utilisateur.findUnique({
      where: { id: data.auteurId },
    });
    if (!auteur) {
      throw new NotFoundException('Auteur introuvable');
    }

    const avis = await this.prisma.avisClient.findUnique({
      where: { id: data.avisClientId },
    });
    if (!avis) {
      throw new NotFoundException('Avis client introuvable');
    }

    return this.prisma.publication.create({
      data: {
        auteurId: data.auteurId,
        avisClientId: data.avisClientId,
        type: data.type,
        contenu: data.contenu,
        mediaUrl: data.mediaUrl,
        liensPreuve: data.liensPreuve,
        nbJaimes: 0,
        nbCommentaires: 0,
        nbPartages: 0,
        datePublication: new Date(data.datePublication),
      },
    });
  }

  async aimer(id: string) {
    const publication = await this.prisma.publication.findUnique({
      where: { id },
    });
    if (!publication) {
      throw new NotFoundException('Publication introuvable');
    }

    return this.prisma.publication.update({
      where: { id },
      data: { nbJaimes: publication.nbJaimes + 1 },
    });
  }

  async partager(id: string) {
    const publication = await this.prisma.publication.findUnique({
      where: { id },
    });
    if (!publication) {
      throw new NotFoundException('Publication introuvable');
    }

    return this.prisma.publication.update({
      where: { id },
      data: { nbPartages: publication.nbPartages + 1 },
    });
  }
}
