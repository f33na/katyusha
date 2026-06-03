import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import type { AdminStats, Project } from '@katyusha/model';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { ProjectsService } from '../projects/projects.service';
import { AdminService } from './admin.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Controller('admin')
export class AdminController {
  constructor(
    private readonly admin: AdminService,
    private readonly projects: ProjectsService,
  ) {}

  @Get('stats')
  stats(): Promise<AdminStats> {
    return this.admin.stats();
  }

  @Get('users/:id/projects')
  async userProjects(@Param('id') id: string): Promise<Project[]> {
    const rows = await this.projects.findAllOwnedBy(id);
    return rows.map((p) => p.toModel());
  }
}
