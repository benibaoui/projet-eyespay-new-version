import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  IsDateString,
  IsNumber,
  Min,
  IsOptional,
  IsUUID,
} from 'class-validator';

export class CreateReunionDto {
  @IsNotEmpty()
  @IsString()
  nom!: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  montantCible!: number;

  @IsDateString()
  dateEcheance!: string;

  @IsOptional()
  @IsUUID()
  clientId?: string;
}
