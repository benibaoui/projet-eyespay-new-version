import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PortefeuilleService } from './portefeuille.service';
import { PortefeuilleController } from './portefeuille.controller';

@Module({
  imports: [PrismaModule],
  providers: [PortefeuilleService],
  controllers: [PortefeuilleController],
})
export class PortefeuilleModule {}
