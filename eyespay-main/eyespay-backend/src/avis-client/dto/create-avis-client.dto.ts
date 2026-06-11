import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateAvisClientDto {
  @IsString()
  utilisateurId!: string;

  @IsString()
  boutiqueId!: string;

  @IsString()
  transactionId!: string;

  @IsNumber()
  note!: number;

  @IsString()
  commentaire!: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @IsOptional()
  @IsString()
  photo?: string;

  @IsOptional()
  @IsString()
  video?: string;

  @IsOptional()
  @IsBoolean()
  verifie?: boolean;

  @IsOptional()
  @IsDateString()
  dateAvis?: string;
}
