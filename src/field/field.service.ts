import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

import { CreateFieldDto } from './dto/field.dto';

@Injectable()
export class FieldService {
    constructor(private prisma: PrismaService) {}


    async createField(createFieldDto: CreateFieldDto){
        const {name} = createFieldDto;

        const checkField = await this.prisma.field.findFirst({where: {name}})

        if(checkField) throw new BadRequestException('Field already exists');

        const createField = await this.prisma.field.create({
            data: {name}
        })
        return {createField}
    }

    async getField(){
        const getAllField = await this.prisma.field.findMany()

        if(!getAllField)  throw new BadRequestException('not have field in database');
        return {getAllField}
    }
}
