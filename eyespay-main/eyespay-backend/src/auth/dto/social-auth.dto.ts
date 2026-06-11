import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class SocialAuthDto {
  @IsNotEmpty() @IsString() name: string
  @IsEmail({}, { message: 'Email invalide' }) email: string
  @IsOptional() @IsString() picture?: string
  @IsOptional() @IsString() phone?: string
  @IsOptional() @IsString() provider?: string
}
