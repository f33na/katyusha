import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import type { User } from '@katyusha/model';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  async findAll(): Promise<User[]> {
    const rows = await this.users.findAll();
    return rows.map((u) => u.toModel());
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<User> {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundException('Пользователь не найден');
    return user.toModel();
  }

  @Post()
  async create(@Body() dto: CreateUserDto): Promise<User> {
    const user = await this.users.create(dto);
    return user.toModel();
  }
}
