import { Type } from 'class-transformer';
import { IsUUID, IsNumber, IsEnum, Min } from 'class-validator';

export enum StatutParticipationDto {
  EN_ATTENTE = 'EN_ATTENTE',
  PAYE = 'PAYE',
  ANNULE = 'ANNULE',
}

export class CreateParticipationDto {
  @IsUUID()
  reunionId: string;

  @IsUUID()
  membreId: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  montantPaye: number;

  @IsEnum(StatutParticipationDto)
  statut: StatutParticipationDto;
}
