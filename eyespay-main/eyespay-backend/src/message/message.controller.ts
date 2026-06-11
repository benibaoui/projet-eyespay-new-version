import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { MessageService } from './message.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { SendVocalDto } from './dto/send-vocal.dto';

@Controller('message')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  /** Envoyer un message texte / paiement / demande */
  @Post()
  envoyer(@Body() dto: CreateMessageDto) {
    return this.messageService.envoyer(dto);
  }

  /** Envoyer une note vocale (audio base64 → fichier enregistré) */
  @Post('vocal')
  sendVocal(@Body() dto: SendVocalDto) {
    return this.messageService.sendVocal(dto);
  }

  /** Lister toutes les conversations d'un utilisateur */
  @Get('conversations/:utilisateurId')
  getConversations(@Param('utilisateurId') utilisateurId: string) {
    return this.messageService.getConversations(utilisateurId);
  }

  /** Total des paiements échangés avec un contact ce mois-ci */
  @Get('echange/:utilisateurId/:contactId')
  totalEchangeMois(
    @Param('utilisateurId') utilisateurId: string,
    @Param('contactId')     contactId: string,
  ) {
    return this.messageService.totalEchangeMois(utilisateurId, contactId);
  }

  /** Tous les messages entre deux utilisateurs (marque aussi comme lus) */
  @Get(':utilisateurId/:contactId')
  getConversation(
    @Param('utilisateurId') utilisateurId: string,
    @Param('contactId')     contactId: string,
  ) {
    return this.messageService.getConversation(utilisateurId, contactId);
  }

  /** Marquer les messages d'un expéditeur comme lus */
  @Patch('lu/:utilisateurId/:expediteurId')
  marquerLu(
    @Param('utilisateurId') utilisateurId: string,
    @Param('expediteurId')  expediteurId: string,
  ) {
    return this.messageService.marquerLu(utilisateurId, expediteurId);
  }

  @Delete(':id')
  supprimer(@Param('id') id: string) {
    return this.messageService.supprimer(id);
  }
}
