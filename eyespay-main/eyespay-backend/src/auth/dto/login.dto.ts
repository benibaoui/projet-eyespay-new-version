import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Email invalide' })
  email: string;

  @IsNotEmpty()
  @MinLength(8, { message: '8 caractères minimum' })
  motDePasse: string;
}
