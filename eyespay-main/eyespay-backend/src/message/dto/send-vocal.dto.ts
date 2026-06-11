import { IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

export class SendVocalDto {
  @IsUUID()
  expediteurId!: string;

  @IsUUID()
  destinataireId!: string;

  /** Audio encodé en base64 data-URL (ex: "data:audio/webm;base64,...") */
  @IsString()
  audioBase64!: string;

  /** Durée en secondes */
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  duration?: number;
}
