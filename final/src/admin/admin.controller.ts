import {
  Controller,
  Get,
  UseGuards,
  Param,
  Put,
  Body,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // Import this if you're implementing JWT authentication
import { BlacklistGuard } from '../auth/blacklist.guard'; // Import BlacklistGuard
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/roles.enum';
import { RolesGuard } from 'src/auth/roles.gurad';

@Controller('admins')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get()
  @UseGuards(JwtAuthGuard, BlacklistGuard, RolesGuard)
  @Roles(Role.ADMINISTRATOR)
  async getAdmins() {
    return this.adminService.getUsers();
  }

  @Get(':firstname')
  @UseGuards(JwtAuthGuard, BlacklistGuard, RolesGuard)
  @Roles(Role.ADMINISTRATOR)
  getHotelByFirstName(@Param('firstname') firstname: string) {
    return this.adminService.findOneByFirstName(firstname);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, BlacklistGuard, RolesGuard)
  @Roles(Role.ADMINISTRATOR)
  updateUser(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateUserDto) {
    return this.adminService.update(id, updateDto);
  }

  @Delete(':id')
  @Roles(Role.ADMINISTRATOR)
  @UseGuards(JwtAuthGuard, BlacklistGuard, RolesGuard)
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.remove(id);
  }
}
