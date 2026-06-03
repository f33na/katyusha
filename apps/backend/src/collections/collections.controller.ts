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
import type { Collection } from '@katyusha/model';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/jwt.strategy';
import { CollectionsService } from './collections.service';
import { CreateCollectionDto } from './dto/create-collection.dto';
import { UpdateCollectionDto } from './dto/update-collection.dto';

@UseGuards(JwtAuthGuard)
@Controller()
export class CollectionsController {
  constructor(private readonly collections: CollectionsService) {}

  @Get('projects/:projectId/collections')
  async findAll(
    @Param('projectId') projectId: string,
    @CurrentUser() user: AuthUser,
  ): Promise<Collection[]> {
    const rows = await this.collections.findAllForProject(projectId, user.id);
    return rows.map((c) => c.toModel());
  }

  @Post('projects/:projectId/collections')
  async create(
    @Param('projectId') projectId: string,
    @Body() dto: CreateCollectionDto,
    @CurrentUser() user: AuthUser,
  ): Promise<Collection> {
    const collection = await this.collections.create(projectId, dto, user.id);
    return collection.toModel();
  }

  @Get('collections/:id')
  async findOne(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<Collection> {
    const collection = await this.collections.findOneForUser(id, user.id);
    return collection.toModel();
  }

  @Patch('collections/:id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateCollectionDto,
    @CurrentUser() user: AuthUser,
  ): Promise<Collection> {
    const collection = await this.collections.update(id, dto, user.id);
    return collection.toModel();
  }

  @Delete('collections/:id')
  @HttpCode(204)
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<void> {
    await this.collections.remove(id, user.id);
  }
}
