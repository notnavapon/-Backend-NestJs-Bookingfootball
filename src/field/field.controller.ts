import { Body, Controller, Post, Request, UseGuards, Get } from '@nestjs/common';
import { FieldService } from './field.service';
import { CreateFieldDto } from './dto/field.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt.guard';

@Controller('field')
export class FieldController {
  constructor(private readonly fieldService: FieldService) {}


  @Get('')
  getField(){
    return this.fieldService.getField();
  }


  @UseGuards(JwtAuthGuard)
  @Post('')
  createField(@Body() createFieldDto : CreateFieldDto){
    return this.fieldService.createField(createFieldDto);
  }
}
