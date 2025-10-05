import { Injectable,BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import {JwtService} from '@nestjs/jwt';

import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/changepassword.dto';



@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService,
        private jwtService: JwtService
    ) {}


    async register(registerDto: RegisterDto){
        const {email , password, name, role} = registerDto;
        const existingUser = await this.prisma.user.findUnique({ where: { email } });

        if(existingUser) throw new BadRequestException('Email already exists');

        
        const hashPassword = await bcrypt.hash(password, 10);
        const user = await this.prisma.user.create({
            data: {email, password: hashPassword, name, role},
            select: {
                id: true,
                email: true,
                name: true,
                role: true
            }
        });
        return {user}
    }

    async login(loginDto: LoginDto){
        const {email, password} = loginDto;

        const user = await this.prisma.user.findUnique({where: {email}});

        if(!user) throw new BadRequestException('This email does not exist');
        
        const decodePassword = await bcrypt.compare(password, user.password)

        if(!decodePassword) throw new BadRequestException('The password is incorrect')

        const token = this.jwtService.sign({ sub: user.id})
        return { access_token: token };
    }

    async changepassword( userId: string, changePassworddto: ChangePasswordDto){
        const { oldPassword , newPassword} = changePassworddto;


        const user = await this.prisma.user.findUnique({
            where: {id: userId},
        });

        if(!user) throw new BadRequestException('This email does not exist');

        const decodePassword = await bcrypt.compare(oldPassword, user.password);

        if(!decodePassword) throw new BadRequestException('The currnet password is incorrect')


    
        const hashPassword = await bcrypt.hash(newPassword, 10);
        const updatePassword = await this.prisma.user.update({
            where: {id: userId},
            data:{ password: hashPassword}
        });
        return(updatePassword)
    }

}
