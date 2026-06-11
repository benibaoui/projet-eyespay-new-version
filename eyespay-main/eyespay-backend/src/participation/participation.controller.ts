import { Controller, Post, Param } from '@nestjs/common';
import { ParticipationService } from './participation.service';

@Controller('participation')
export class ParticipationController {
  constructor(private readonly participationService: ParticipationService) {}

  @Post(':id/payer')
  payer(@Param('id') id: string) {
    return this.participationService.payer(id);
  }

  @Post(':id/annuler')
  annuler(@Param('id') id: string) {
    return this.participationService.annuler(id);
  }
}
