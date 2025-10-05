import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Res,
  Patch,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guard/jwt.guard';
import type { Response } from 'express';

import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/changepassword.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const token = await this.authService.login(loginDto);

    res.cookie('access_token', token.access_token, {
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60, 
      sameSite: 'strict', 
    });

    return { message: 'Login successful' };
  }

  @UseGuards(JwtAuthGuard)
  @Patch('changepassword')
  changePassword(@Request() req,@Body() changePasswordDto: ChangePasswordDto){
    const userId = req.user.id;
    return this.authService.changepassword(userId, changePasswordDto);
  }


}
