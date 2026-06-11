import { IsNotEmpty, IsString } from 'class-validator';

export class CreateMessageLitigeDto {
  @IsNotEmpty()
  @IsString()
  message: string;
}
