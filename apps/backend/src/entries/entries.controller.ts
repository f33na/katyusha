import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import type { Entry } from '@katyusha/model';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/jwt.strategy';
import { EntriesService } from './entries.service';
import { CreateEntryDto } from './dto/create-entry.dto';
import { UpdateEntryDto } from './dto/update-entry.dto';

@UseGuards(JwtAuthGuard)
@Controller()
export class EntriesController {
  constructor(private readonly entries: EntriesService) {}

  @Get('collections/:collectionId/entries')
  async findAll(
    @Param('collectionId') collectionId: string,
    @CurrentUser() user: AuthUser,
  ): Promise<Entry[]> {
    const rows = await this.entries.findAllForCollection(collectionId, user.id);
    return rows.map((e) => e.toModel());
  }

  @Post('collections/:collectionId/entries')
  async create(
    @Param('collectionId') collectionId: string,
    @Body() dto: CreateEntryDto,
    @CurrentUser() user: AuthUser,
  ): Promise<Entry> {
    const entry = await this.entries.create(collectionId, dto, user.id);
    return entry.toModel();
  }

  @Get('entries/:id')
  async findOne(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<Entry> {
    const entry = await this.entries.findOneForUser(id, user.id);
    return entry.toModel();
  }

  @Patch('entries/:id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateEntryDto,
    @CurrentUser() user: AuthUser,
  ): Promise<Entry> {
    const entry = await this.entries.update(id, dto, user.id);
    return entry.toModel();
  }

  @Delete('entries/:id')
  @HttpCode(204)
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<void> {
    await this.entries.remove(id, user.id);
  }
}
