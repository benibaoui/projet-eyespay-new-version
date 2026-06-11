import { IsOptional, IsNumber, IsArray, IsString, IsEnum, Min, Max } from 'class-validator';

export class UpdateBoutiqueDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(5)
  noteGlobale?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  badges?: string[];

  @IsOptional()
  @IsEnum(['ACTIF', 'INACTIF'])
  statut?: string;

  @IsOptional()
  @IsString()
  nomBoutique?: string;

  @IsOptional()
  @IsString()
  adresse?: string;

  @IsOptional()
  @IsString()
  categorie?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  photoProfil?: string;

  @IsOptional()
  @IsString()
  photoCouverture?: string;
}
