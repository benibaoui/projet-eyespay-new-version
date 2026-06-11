import { Controller, Post, Body, Param, Patch } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  envoyer(@Body() createNotificationDto: CreateNotificationDto) {
    return this.notificationService.envoyer(createNotificationDto);
  }

  @Patch(':id/lue')
  marquerLue(@Param('id') id: string) {
    return this.notificationService.marquerLue(id);
  }
}
