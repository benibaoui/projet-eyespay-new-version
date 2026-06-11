import { IsEnum, IsOptional, IsString } from 'class-validator';

export enum TypeDecision {
  REMBOURSER_ACHETEUR = 'REMBOURSER_ACHETEUR',
  LIBERER_VENDEUR = 'LIBERER_VENDEUR',
  PARTAGE = 'PARTAGE',
}

export class DecisionLitigeDto {
  @IsEnum(TypeDecision)
  decision: TypeDecision;

  @IsOptional()
  @IsString()
  noteAdmin?: string;
}
