import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import type {
  Project,
  ProjectAccess,
  ProjectMember,
  ProjectMemberDetail,
} from '@katyusha/model';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/jwt.strategy';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { AddMemberDto } from './dto/add-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';

@UseGuards(JwtAuthGuard)
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get()
  async findAll(@CurrentUser() user: AuthUser): Promise<Project[]> {
    const rows = await this.projects.findAllForUser(user.id);
    return rows.map((p) => p.toModel());
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<Project> {
    const project = await this.projects.findOneForUser(id, user.id);
    return project.toModel();
  }

  /** Роль текущего пользователя в проекте — для гейтинга UI. */
  @Get(':id/me')
  async myAccess(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<ProjectAccess> {
    const role = await this.projects.getRole(id, user.id);
    if (!role) throw new ForbiddenException('Нет доступа к проекту');
    return { role };
  }

  @Get(':id/members')
  async members(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<ProjectMemberDetail[]> {
    return this.projects.listMembers(id, user.id);
  }

  @Post(':id/members')
  async addMember(
    @Param('id') id: string,
    @Body() dto: AddMemberDto,
    @CurrentUser() user: AuthUser,
  ): Promise<ProjectMember> {
    const member = await this.projects.addMember(
      id,
      user.id,
      dto.email,
      dto.role,
    );
    return member.toModel();
  }

  @Patch(':id/members/:userId')
  async updateMember(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @Body() dto: UpdateMemberDto,
    @CurrentUser() user: AuthUser,
  ): Promise<ProjectMember> {
    const member = await this.projects.updateMember(
      id,
      user.id,
      userId,
      dto.role,
    );
    return member.toModel();
  }

  @Delete(':id/members/:userId')
  @HttpCode(204)
  async removeMember(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @CurrentUser() user: AuthUser,
  ): Promise<void> {
    await this.projects.removeMember(id, user.id, userId);
  }

  @Post()
  async create(
    @Body() dto: CreateProjectDto,
    @CurrentUser() user: AuthUser,
  ): Promise<Project> {
    const project = await this.projects.create(dto, user.id);
    return project.toModel();
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateProjectDto,
    @CurrentUser() user: AuthUser,
  ): Promise<Project> {
    const project = await this.projects.update(id, dto, user.id);
    return project.toModel();
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<void> {
    await this.projects.remove(id, user.id);
  }
}
