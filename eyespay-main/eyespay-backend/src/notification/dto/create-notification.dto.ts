import { Type } from 'class-transformer';
import {
  IsUUID,
  IsString,
  IsBoolean,
  IsDateString,
  IsEnum,
} from 'class-validator';

export enum NotificationTypeDto {
  INFO = 'INFO',
  ALERT = 'ALERT',
  TRANSACTION = 'TRANSACTION',
  SYSTEM = 'SYSTEM',
}

export class CreateNotificationDto {
  @IsUUID()
  utilisateurId: string;

  @IsEnum(NotificationTypeDto)
  type: NotificationTypeDto;

  @IsString()
  message: string;

  @IsBoolean()
  @Type(() => Boolean)
  lue: boolean;

  @IsUUID()
  entiteId: string;

  @IsDateString()
  dateEnvoi: string;
}
