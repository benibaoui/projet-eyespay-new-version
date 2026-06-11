import { Controller, Post, Body, Param } from '@nestjs/common';
import { PublicationService } from './publication.service';
import { CreatePublicationDto } from './dto/create-publication.dto';

@Controller('publication')
export class PublicationController {
  constructor(private readonly publicationService: PublicationService) {}

  @Post()
  publier(@Body() createPublicationDto: CreatePublicationDto) {
    return this.publicationService.publier(createPublicationDto);
  }

  @Post(':id/aimer')
  aimer(@Param('id') id: string) {
    return this.publicationService.aimer(id);
  }

  @Post(':id/partager')
  partager(@Param('id') id: string) {
    return this.publicationService.partager(id);
  }
}
