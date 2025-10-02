import { Controller, Post , Body , UseGuards, Request } from '@nestjs/common';
import {AuthService} from './auth.service';
import {JwtAuthGuard} from './guard/jwt.guard';

import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/changepassword.dto';


@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService ){}

    @Post('register')
    register(@Body() registerDto: RegisterDto){
        return this.authService.register(registerDto);
    }

    @Post('login')
    login(@Body() loginDto: LoginDto){
        return this.authService.login(loginDto);
    }

    // @Post('')
    // changePassword(@Body() body: ChangePasswordDto){}
}
