import { IsOptional, IsString } from 'class-validator';

export class ListBoutiquesDto {
  @IsOptional()
  @IsString()
  categorie?: string;
}
