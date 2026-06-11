import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ParticipationService } from './participation.service';
import { ParticipationController } from './participation.controller';

@Module({
  imports: [PrismaModule],
  providers: [ParticipationService],
  controllers: [ParticipationController],
})
export class ParticipationModule {}
