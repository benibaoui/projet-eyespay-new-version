import { IsUUID, IsString, IsOptional, IsNumber, Min } from 'class-validator';

export class CreatePortefeuilleDto {
  @IsUUID()
  utilisateurId: string;

  @IsString()
  devise: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  plafondEnvoi?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  plafondRetrait?: number;
}
