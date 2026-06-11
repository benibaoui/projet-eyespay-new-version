import { Module } from '@nestjs/common';
import { BoutiquesService } from './boutiques.service';
import { BoutiquesController } from './boutiques.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [BoutiquesController],
  providers: [BoutiquesService, PrismaService],
})
export class BoutiquesModule {}