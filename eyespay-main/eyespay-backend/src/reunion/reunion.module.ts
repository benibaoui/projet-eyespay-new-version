import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ReunionService } from './reunion.service';
import { ReunionController } from './reunion.controller';

@Module({
  imports: [PrismaModule],
  providers: [ReunionService],
  controllers: [ReunionController],
})
export class ReunionModule {}
