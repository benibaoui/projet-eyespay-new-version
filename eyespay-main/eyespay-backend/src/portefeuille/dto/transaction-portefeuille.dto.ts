import { IsNumber, Min } from 'class-validator';

export class TransactionPortefeuilleDto {
  @IsNumber()
  @Min(0.01)
  montant: number;
}
