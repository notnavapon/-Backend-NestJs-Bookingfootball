import { IsString, IsNotEmpty } from 'class-validator';

export class CreateFieldDto {
  
  @IsString()
  name: string;
}
