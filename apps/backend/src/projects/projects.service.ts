import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectEntity } from './project.entity';
import { ProjectMemberEntity } from './project-member.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly projects: Repository<ProjectEntity>,
    @InjectRepository(ProjectMemberEntity)
    private readonly members: Repository<ProjectMemberEntity>,
  ) {}

  /** Проекты, к которым у пользователя есть доступ (владелец или участник). */
  async findAllForUser(userId: string): Promise<ProjectEntity[]> {
    const memberRows = await this.members.find({ where: { userId } });
    const memberProjectIds = memberRows.map((m) => m.projectId);
    return this.projects
      .createQueryBuilder('p')
      .where('p.ownerId = :userId', { userId })
      .orWhere(
        memberProjectIds.length ? 'p.id IN (:...ids)' : '1 = 0',
        memberProjectIds.length ? { ids: memberProjectIds } : {},
      )
      .orderBy('p.createdAt', 'DESC')
      .getMany();
  }

  /** Проекты, которыми владеет указанный пользователь (для админа). */
  findAllOwnedBy(ownerId: string): Promise<ProjectEntity[]> {
    return this.projects.find({
      where: { ownerId },
      order: { createdAt: 'DESC' },
    });
  }

  /** Достаёт проект с проверкой доступа пользователя. */
  async findOneForUser(id: string, userId: string): Promise<ProjectEntity> {
    const project = await this.projects.findOne({ where: { id } });
    if (!project) throw new NotFoundException('Проект не найден');
    await this.assertAccess(project, userId);
    return project;
  }

  async create(
    dto: CreateProjectDto,
    ownerId: string,
  ): Promise<ProjectEntity> {
    const existing = await this.projects.findOne({
      where: { slug: dto.slug },
    });
    if (existing) throw new ConflictException('slug уже занят');

    const project = await this.projects.save(
      this.projects.create({
        name: dto.name,
        slug: dto.slug,
        domain: dto.domain ?? null,
        ownerId,
        status: 'active',
      }),
    );
    await this.members.save(
      this.members.create({ projectId: project.id, userId: ownerId, role: 'owner' }),
    );
    return project;
  }

  async update(
    id: string,
    dto: UpdateProjectDto,
    userId: string,
  ): Promise<ProjectEntity> {
    const project = await this.findOneForUser(id, userId);
    if (dto.slug && dto.slug !== project.slug) {
      const clash = await this.projects.findOne({ where: { slug: dto.slug } });
      if (clash) throw new ConflictException('slug уже занят');
    }
    Object.assign(project, {
      name: dto.name ?? project.name,
      slug: dto.slug ?? project.slug,
      domain: dto.domain ?? project.domain,
      status: dto.status ?? project.status,
    });
    return this.projects.save(project);
  }

  async remove(id: string, userId: string): Promise<void> {
    const project = await this.projects.findOne({ where: { id } });
    if (!project) throw new NotFoundException('Проект не найден');
    if (project.ownerId !== userId) {
      throw new ForbiddenException('Удалять проект может только владелец');
    }
    await this.members.delete({ projectId: id });
    await this.projects.remove(project);
  }

  private async assertAccess(
    project: ProjectEntity,
    userId: string,
  ): Promise<void> {
    if (project.ownerId === userId) return;
    const membership = await this.members.findOne({
      where: { projectId: project.id, userId },
    });
    if (!membership) throw new ForbiddenException('Нет доступа к проекту');
  }
}
