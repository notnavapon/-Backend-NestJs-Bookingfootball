import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BookingModule } from './booking/booking.module';
import { FieldModule } from './field/field.module';



@Module({
  imports: [PrismaModule, AuthModule, BookingModule, FieldModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
