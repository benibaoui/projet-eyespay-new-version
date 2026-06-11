import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { LitigesService } from './litiges.service';
import { LitigesController } from './litiges.controller';

@Module({
  imports: [PrismaModule],
  providers: [LitigesService],
  controllers: [LitigesController],
})
export class LitigesModule {}
