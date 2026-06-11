import {
  IsUUID,
  IsString,
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsDateString,
} from 'class-validator';

export enum PublicationTypeDto {
  TEXTE = 'TEXTE',
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUTRE = 'AUTRE',
}

export class CreatePublicationDto {
  @IsUUID()
  auteurId: string;

  @IsUUID()
  avisClientId: string;

  @IsEnum(PublicationTypeDto)
  type: PublicationTypeDto;

  @IsString()
  @IsNotEmpty()
  contenu: string;

  @IsString()
  mediaUrl: string;

  @IsBoolean()
  liensPreuve: boolean;

  @IsDateString()
  datePublication: string;
}
