import { IsUUID } from 'class-validator';

export class InviteReunionDto {
  @IsUUID()
  membreId: string;
}
