import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export enum TypeMessage {
  TEXTE           = 'TEXTE',
  PAIEMENT_ENVOYE = 'PAIEMENT_ENVOYE',
  DEMANDE_ARGENT  = 'DEMANDE_ARGENT',
  QR_CODE         = 'QR_CODE',
  IMAGE           = 'IMAGE',
  VIDEO           = 'VIDEO',
  VOCAL           = 'VOCAL',
  LOCALISATION    = 'LOCALISATION',
  SYSTEME         = 'SYSTEME',
}

export class CreateMessageDto {
  @IsUUID()
  expediteurId!: string;

  @IsUUID()
  destinataireId!: string;

  @IsOptional()
  @IsEnum(TypeMessage)
  type?: TypeMessage;

  @IsOptional()
  @IsString()
  contenu?: string;

  @IsOptional()
  @IsString()
  mediaUrl?: string;

  @IsOptional()
  @IsString()
  montant?: string;

  @IsOptional()
  @IsString()
  transactionRef?: string;

  @IsOptional()
  @IsBoolean()
  @Type(() => Boolean)
  lu?: boolean;
}
