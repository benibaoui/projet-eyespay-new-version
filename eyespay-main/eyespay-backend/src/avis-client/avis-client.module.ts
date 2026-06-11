import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AvisClientService } from './avis-client.service';
import { AvisClientController } from './avis-client.controller';

@Module({
  imports: [PrismaModule],
  providers: [AvisClientService],
  controllers: [AvisClientController],
})
export class AvisClientModule {}
