import { Controller, Get, Post, Body, Patch, Param, Delete,Request,UseGuards } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingDto } from './dto/booking.dto';


import { JwtAuthGuard } from 'src/auth/guard/jwt.guard';

@Controller('booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @UseGuards(JwtAuthGuard)
  @Post('')
  createBooking(@Request() req,@Body() bookingDto : BookingDto){
    const userId = req.user.id;
    return this.bookingService.createBooking(userId, bookingDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteBooking(@Request() req,@Param('id') bookingId: string){
    const userId = req.user.id;
    const role = req.user.role;
    return this.bookingService.deleteBooking(bookingId,role,userId)
  }

  @Get('')
  getAllBooking(){
    return this.bookingService.getAllBooking()
  }


}
