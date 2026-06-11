import { IsEmail, IsString, Length, Matches, MinLength } from 'class-validator';

export class ResetPasswordDto {
  @IsEmail({}, { message: 'Adresse email invalide' })
  email: string;

  @IsString()
  @Length(6, 6, { message: 'Code invalide' })
  @Matches(/^\d{6}$/, { message: 'Code invalide' })
  code: string;

  @IsString()
  @MinLength(8, { message: 'Le mot de passe doit contenir au moins 8 caractères' })
  nouveauMotDePasse: string;
}
