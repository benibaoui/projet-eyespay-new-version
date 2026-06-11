import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { NabooPayService } from './naboopay.service';
import { NabooPayController } from './naboopay.controller';

@Module({
  imports: [PrismaModule],
  providers: [NabooPayService],
  controllers: [NabooPayController],
  exports: [NabooPayService],
})
export class NabooPayModule {}
