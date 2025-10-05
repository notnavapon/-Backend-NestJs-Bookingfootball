import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

import { BookingDto } from './dto/booking.dto';

@Injectable()
export class BookingService {
  constructor(private prisma: PrismaService) {}

  async createBooking(userId: string, bookingDto: BookingDto) {
    const { fieldId, date, slot } = bookingDto;

    const checkBooking = await this.prisma.booking.findFirst({
      where: { fieldId, date, slot },
    });

    if (checkBooking) throw new BadRequestException('Booking already exists');

    const booking = await this.prisma.booking.create({
      data: {
        fieldId,
        userId,
        date,
        slot,
      },
    });

    return { booking };
  }

  async deleteBooking(bookingId: string, role: string, userId: string) {
    const checkBooking = await this.prisma.booking.findFirst({
      where: { id: bookingId },
    });

    if (!checkBooking) throw new BadRequestException('Booking already deleted');

    if (role === 'Admin') {
      const deleteBooking = await this.prisma.booking.delete({
        where: { id: bookingId },
      });
      return { deleteBooking };
    }
    if (checkBooking?.userId !== userId)
      throw new BadRequestException('User does not match!');

    const deleteBooking = await this.prisma.booking.delete({
      where: { id: bookingId },
    });
    return { deleteBooking };
  }

  async getAllBooking() {
    const allBooking = await this.prisma.booking.findMany();
    return allBooking;
  }
}
