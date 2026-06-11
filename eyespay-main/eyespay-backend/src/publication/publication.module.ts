import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PublicationService } from './publication.service';
import { PublicationController } from './publication.controller';

@Module({
  imports: [PrismaModule],
  providers: [PublicationService],
  controllers: [PublicationController],
})
export class PublicationModule {}
