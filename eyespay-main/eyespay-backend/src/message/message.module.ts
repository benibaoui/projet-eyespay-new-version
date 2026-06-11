import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { MessageService } from './message.service';
import { MessageController } from './message.controller';
import { ChatGateway } from '../chat/chat.gateway';

@Module({
  imports: [PrismaModule],
  providers: [MessageService, ChatGateway],
  controllers: [MessageController],
  exports: [ChatGateway],
})
export class MessageModule {}
