// auth/auth.controller.ts
import { Controller, Post, Body, Get, UseGuards, Headers } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BlacklistGuard } from './blacklist.guard';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('login')
    async login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }

    @Post('register')
    async register(@Body() registerDto: RegisterDto) {
        return this.authService.register(registerDto);
    }
    @UseGuards(JwtAuthGuard, BlacklistGuard)
    @Get('roles')
    async getRoles() {
        return this.authService.getRoles();
    }

    @Post('logout')
    @UseGuards(JwtAuthGuard)
    async logout(@Headers('authorization') auth: string) {
    const token = auth.split(' ')[1];
    return this.authService.logout(token);
  }
}