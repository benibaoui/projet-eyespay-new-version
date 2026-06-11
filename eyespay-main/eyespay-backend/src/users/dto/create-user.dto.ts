import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsIn,
  Matches,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  nom: string;

  @IsEmail({}, { message: 'Email invalide' })
  email: string;

  @IsNotEmpty({ message: 'Le téléphone est obligatoire' })
  @Matches(/^[0-9]{9}$/, {
    message: 'Numéro de téléphone invalide (9 chiffres)',
  })
  telephone: string;

  @IsNotEmpty({ message: 'Le mot de passe est obligatoire' })
  @MinLength(6, {
    message: 'Le mot de passe doit contenir au moins 6 caractères',
  })
  motDePasse: string;

  @IsOptional()
  @IsIn(['client', 'vendeur', 'admin'], {
    message: 'Le type de compte doit être client, vendeur ou admin',
  })
  typeCompte?: 'client' | 'vendeur' | 'admin';
}
