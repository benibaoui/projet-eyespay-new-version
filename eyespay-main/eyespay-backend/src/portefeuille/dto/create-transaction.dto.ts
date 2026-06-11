import { IsUUID, IsNumber, Min, IsEnum } from 'class-validator';

export enum TypeTransaction {
  ENVOI = 'ENVOI',
  PAIEMENT = 'PAIEMENT',
}

export class CreateTransactionDto {
  @IsUUID()
  recepteurId: string;

  @IsNumber()
  @Min(0.01)
  montant: number;

  @IsEnum(TypeTransaction)
  type: TypeTransaction;
}
