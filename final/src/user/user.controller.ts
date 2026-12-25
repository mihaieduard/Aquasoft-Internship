import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BlacklistGuard } from '../auth/blacklist.guard';
import { RolesGuard } from '../auth/roles.gurad';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/roles.enum';

@Controller('user')
@UseGuards(JwtAuthGuard, BlacklistGuard, RolesGuard)
@Roles(Role.ADMINISTRATOR)
export class UserController {
    constructor(private userService: UserService) {}

    @Get()
    async getUsers() {
        return this.userService.getUsers();
    }
}
