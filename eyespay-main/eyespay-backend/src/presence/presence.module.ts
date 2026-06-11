import { Module } from '@nestjs/common';
import { PresenceGateway } from './presence.gateway';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [PresenceGateway],
})
export class PresenceModule {}
