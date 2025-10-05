import { IsEnum, IsISO8601, IsString, IsNotEmpty } from 'class-validator';
import { Slot } from '@prisma/client';

export class BookingDto {
  
  @IsString()
  fieldId: string;

  @IsISO8601() 
  date: string;

  @IsEnum(Slot, { message: 'slot must be MORNING or AFTERNOON' })
  slot: Slot;
}
