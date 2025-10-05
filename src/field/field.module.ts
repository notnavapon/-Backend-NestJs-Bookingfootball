import { Module } from '@nestjs/common';
import { FieldService } from './field.service';
import { FieldController } from './field.controller';
import { AuthModule } from 'src/auth/auth.module';
import { PrismaModule } from 'src/prisma/prisma.module';


@Module({
  imports: [AuthModule, PrismaModule],
  controllers: [FieldController],
  providers: [FieldService],
})
export class FieldModule {}
