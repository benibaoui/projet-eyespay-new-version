import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { SendVocalDto } from './dto/send-vocal.dto';
import { ChatGateway } from '../chat/chat.gateway';

@Injectable()
export class MessageService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly chat: ChatGateway,
  ) {}

  async envoyer(data: CreateMessageDto) {
    const [expediteur, destinataire] = await Promise.all([
      this.prisma.utilisateur.findUnique({ where: { id: data.expediteurId } }),
      this.prisma.utilisateur.findUnique({ where: { id: data.destinataireId } }),
    ]);
    if (!expediteur)   throw new NotFoundException('Expéditeur introuvable');
    if (!destinataire) throw new NotFoundException('Destinataire introuvable');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: any = {
      expediteurId:   data.expediteurId,
      destinataireId: data.destinataireId,
      type:           data.type ?? 'TEXTE',
      contenu:        data.contenu ?? null,
      mediaUrl:       data.mediaUrl ?? null,
      montant:        data.montant  ?? null,
      transactionRef: data.transactionRef ?? null,
      lu:             data.lu ?? false,
    };

    const message = await this.prisma.message.create({
      data: payload,
      include: {
        expediteur:   { select: { id: true, nom: true } },
        destinataire: { select: { id: true, nom: true } },
      },
    });

    // Diffusion temps réel aux deux interlocuteurs
    this.chat.notifyNewMessage(message);
    return message;
  }

  /** Enregistre un fichier audio et crée un message VOCAL */
  async sendVocal(dto: SendVocalDto) {
    const [expediteur, destinataire] = await Promise.all([
      this.prisma.utilisateur.findUnique({ where: { id: dto.expediteurId } }),
      this.prisma.utilisateur.findUnique({ where: { id: dto.destinataireId } }),
    ]);
    if (!expediteur)   throw new NotFoundException('Expéditeur introuvable');
    if (!destinataire) throw new NotFoundException('Destinataire introuvable');

    const match = dto.audioBase64.match(/^data:([^;]+);base64,(.+)$/s);
    if (!match) throw new BadRequestException('Format audio invalide (attendu: data:<mime>;base64,<data>)');

    const mimeType  = match[1];
    const rawBase64 = match[2];
    const buffer    = Buffer.from(rawBase64, 'base64');

    const extMap: Record<string, string> = {
      'audio/webm':             'webm',
      'audio/webm;codecs=opus': 'webm',
      'audio/mp4':              'm4a',
      'audio/aac':              'aac',
      'audio/ogg':              'ogg',
      'audio/ogg;codecs=opus':  'ogg',
      'audio/mpeg':             'mp3',
    };
    const ext = extMap[mimeType] ?? extMap[mimeType.split(';')[0]] ?? 'webm';

    const dir = join(process.cwd(), 'uploads', 'voices');
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    writeFileSync(join(dir, filename), buffer);

    const mediaUrl = `/uploads/voices/${filename}`;

    const message = await this.prisma.message.create({
      data: {
        expediteurId:   dto.expediteurId,
        destinataireId: dto.destinataireId,
        type:           'VOCAL',
        contenu:        null,
        mediaUrl,
        montant:        dto.duration != null ? String(dto.duration) : null,
        lu:             false,
      },
      include: {
        expediteur:   { select: { id: true, nom: true } },
        destinataire: { select: { id: true, nom: true } },
      },
    });

    this.chat.notifyNewMessage(message);
    return message;
  }

  /** Liste toutes les conversations (dernier message par contact) */
  async getConversations(utilisateurId: string) {
    const messages = await this.prisma.message.findMany({
      where: {
        OR: [
          { expediteurId: utilisateurId },
          { destinataireId: utilisateurId },
        ],
      },
      orderBy: { createdAt: 'desc' },
      include: {
        expediteur:   { select: { id: true, nom: true, email: true } },
        destinataire: { select: { id: true, nom: true, email: true } },
      },
    });

    const seen = new Set<string>();
    const conversations: typeof messages = [];
    for (const msg of messages) {
      const contactId =
        msg.expediteurId === utilisateurId ? msg.destinataireId : msg.expediteurId;
      if (!seen.has(contactId)) {
        seen.add(contactId);
        conversations.push(msg);
      }
    }
    return conversations;
  }

  /** Tous les messages entre deux utilisateurs */
  async getConversation(utilisateurId: string, contactId: string) {
    await this.marquerLu(utilisateurId, contactId);
    return this.prisma.message.findMany({
      where: {
        OR: [
          { expediteurId: utilisateurId, destinataireId: contactId },
          { expediteurId: contactId,     destinataireId: utilisateurId },
        ],
      },
      orderBy: { createdAt: 'asc' },
      include: {
        expediteur:   { select: { id: true, nom: true } },
        destinataire: { select: { id: true, nom: true } },
      },
    });
  }

  // Total réel des paiements échangés avec un contact sur le mois en cours.
  // Renvoie le volume total + le détail reçu / envoyé.
  async totalEchangeMois(utilisateurId: string, contactId: string) {
    const debutMois = new Date();
    debutMois.setDate(1);
    debutMois.setHours(0, 0, 0, 0);

    const paiements = await this.prisma.message.findMany({
      where: {
        type: 'PAIEMENT_ENVOYE',
        dateEnvoi: { gte: debutMois },
        OR: [
          { expediteurId: utilisateurId, destinataireId: contactId },
          { expediteurId: contactId,     destinataireId: utilisateurId },
        ],
      },
      select: { montant: true, expediteurId: true },
    });

    let recu = 0;
    let envoye = 0;
    for (const p of paiements) {
      const m = Number(p.montant || 0);
      if (p.expediteurId === utilisateurId) envoye += m;
      else recu += m;
    }

    return {
      total: recu + envoye, // volume échangé
      recu,
      envoye,
      net: recu - envoye,
    };
  }

  async marquerLu(utilisateurId: string, expediteurId: string) {
    const res = await this.prisma.message.updateMany({
      where: { destinataireId: utilisateurId, expediteurId, lu: false },
      data:  { lu: true },
    });
    // Prévient l'expéditeur en temps réel que ses messages ont été lus (✓✓)
    if (res.count > 0) this.chat.notifyRead(expediteurId, utilisateurId);
    return res;
  }

  async supprimer(id: string) {
    const message = await this.prisma.message.findUnique({ where: { id } });
    if (!message) throw new NotFoundException('Message introuvable');
    return this.prisma.message.delete({ where: { id } });
  }
}
