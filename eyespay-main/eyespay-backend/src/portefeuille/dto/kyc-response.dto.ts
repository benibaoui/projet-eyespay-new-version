import { TypeDocument, StatutKyc } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class KycResponseDto {
  @ApiProperty({
    description: 'Identifiant du KYC',
    example: '6f47b8fb-8c44-42d4-a9f3-3c1456abf2a1',
  })
  id: string;

  @ApiProperty({
    description: 'Identifiant de l’utilisateur',
    example: 'b3dff2c5-e2f8-4ccb-9a0f-8c8de7ceb892',
  })
  utilisateurId: string;

  @ApiProperty({ enum: TypeDocument, description: 'Type de document' })
  typeDocument: TypeDocument;

  @ApiProperty({ description: 'URL du document scanné' })
  photoDocument: string;

  @ApiProperty({ description: 'URL de la vidéo selfie' })
  selfieVideo: string;

  @ApiProperty({
    enum: StatutKyc,
    description: 'Statut de la vérification KYC',
  })
  statut: StatutKyc;

  @ApiProperty({
    description: 'Date de dernière vérification',
    type: String,
    format: 'date-time',
  })
  @Type(() => Date)
  dateVerif: Date;
}
