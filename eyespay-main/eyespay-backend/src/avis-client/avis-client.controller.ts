import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { AvisClientService } from './avis-client.service';
import { CreateAvisClientDto } from './dto/create-avis-client.dto';

@Controller('avis-client')
export class AvisClientController {
  constructor(private readonly avisClientService: AvisClientService) {}

  // Paiements de l'utilisateur éligibles à un avis (pour l'écran Composer)
  @Get('eligibles/:utilisateurId')
  paiementsEligibles(@Param('utilisateurId') utilisateurId: string) {
    return this.avisClientService.paiementsEligibles(utilisateurId);
  }

  @Post()
  publier(@Body() createAvisClientDto: CreateAvisClientDto) {
    return this.avisClientService.publier(createAvisClientDto);
  }

  @Post(':id/signaler')
  signaler(@Param('id') id: string) {
    return this.avisClientService.signaler(id);
  }

  // Like / unlike d'un avis
  @Post(':id/like')
  toggleLike(@Param('id') id: string, @Body() body: { utilisateurId: string }) {
    return this.avisClientService.toggleLike(id, body.utilisateurId);
  }

  // Commentaires d'un avis
  @Get(':id/commentaires')
  getCommentaires(@Param('id') id: string) {
    return this.avisClientService.getCommentaires(id);
  }

  @Post(':id/commentaires')
  addCommentaire(
    @Param('id') id: string,
    @Body() body: { utilisateurId: string; contenu: string },
  ) {
    return this.avisClientService.addCommentaire(id, body.utilisateurId, body.contenu);
  }
}
