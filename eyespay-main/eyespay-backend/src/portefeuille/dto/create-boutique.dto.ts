import { IsUUID, IsString, IsNotEmpty, IsUrl } from 'class-validator';

export class CreateBoutiqueDto {
  @IsUUID()
  proprietaireId: string;

  @IsNotEmpty()
  @IsString()
  nomBoutique: string;

  @IsNotEmpty()
  @IsString()
  adresse: string;

  @IsNotEmpty()
  @IsString()
  categorie: string;

  @IsUrl({}, { message: 'photoProfil doit être une URL valide' })
  photoProfil: string;

  @IsUrl({}, { message: 'photoCouverture doit être une URL valide' })
  photoCouverture: string;
}
