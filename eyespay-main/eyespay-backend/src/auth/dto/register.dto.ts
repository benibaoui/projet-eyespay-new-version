import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  Matches,
  MinLength,
  IsOptional,
  IsString,
} from 'class-validator';
import { TypeCompte } from '@prisma/client';

export class RegisterDto {
  @IsNotEmpty() nom: string;

  @IsEmail({}, { message: 'Email invalide' })
  email: string;

  @IsNotEmpty()
  @Matches(/^[0-9]{9}$/, { message: '9 chiffres requis' })
  telephone: string;

  @MinLength(8, { message: '8 caractères minimum' })
  motDePasse: string;

  @IsEnum(TypeCompte)
  typeCompte: TypeCompte;

  @IsOptional() @IsString() nomBoutique?: string;
  @IsOptional() @IsString() adresse?: string;
  @IsOptional() @IsString() categorie?: string;
  @IsOptional() @IsString() description?: string;
}
