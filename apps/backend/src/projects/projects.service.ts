import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type {
  AssignableProjectRole,
  ProjectMemberDetail,
  ProjectRole,
} from '@katyusha/model';
import { UsersService } from '../users/users.service';
import { ProjectEntity } from './project.entity';
import { ProjectMemberEntity } from './project-member.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

/** Иерархия прав внутри проекта: viewer < editor < owner. */
const ROLE_RANK: Record<ProjectRole, number> = {
  viewer: 0,
  editor: 1,
  owner: 2,
};

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly projects: Repository<ProjectEntity>,
    @InjectRepository(ProjectMemberEntity)
    private readonly members: Repository<ProjectMemberEntity>,
    private readonly users: UsersService,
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

  /** Роль пользователя в проекте (owner для владельца), либо null — нет доступа. */
  async getRole(
    projectId: string,
    userId: string,
  ): Promise<ProjectRole | null> {
    const project = await this.projects.findOne({ where: { id: projectId } });
    if (!project) throw new NotFoundException('Проект не найден');
    if (project.ownerId === userId) return 'owner';
    const membership = await this.members.findOne({
      where: { projectId, userId },
    });
    return membership ? membership.role : null;
  }

  /** Бросает, если у пользователя нет роли не ниже `min` в проекте. */
  async assertRole(
    projectId: string,
    userId: string,
    min: ProjectRole,
  ): Promise<void> {
    const role = await this.getRole(projectId, userId);
    if (!role) throw new ForbiddenException('Нет доступа к проекту');
    if (ROLE_RANK[role] < ROLE_RANK[min]) {
      throw new ForbiddenException('Недостаточно прав в проекте');
    }
  }

  /** Достаёт проект с проверкой доступа на чтение (viewer и выше). */
  async findOneForUser(id: string, userId: string): Promise<ProjectEntity> {
    await this.assertRole(id, userId, 'viewer');
    return (await this.projects.findOne({ where: { id } }))!;
  }

  async create(dto: CreateProjectDto, ownerId: string): Promise<ProjectEntity> {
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
      this.members.create({
        projectId: project.id,
        userId: ownerId,
        role: 'owner',
      }),
    );
    return project;
  }

  async update(
    id: string,
    dto: UpdateProjectDto,
    userId: string,
  ): Promise<ProjectEntity> {
    await this.assertRole(id, userId, 'owner');
    const project = (await this.projects.findOne({ where: { id } }))!;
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

  // --- Участники проекта ---

  /** Список участников проекта с данными пользователей (доступ — любой участник). */
  async listMembers(
    projectId: string,
    userId: string,
  ): Promise<ProjectMemberDetail[]> {
    await this.assertRole(projectId, userId, 'viewer');
    const members = await this.members.find({
      where: { projectId },
      order: { createdAt: 'ASC' },
    });
    return Promise.all(
      members.map(async (m) => {
        const user = await this.users.findById(m.userId);
        return {
          ...m.toModel(),
          email: user?.email ?? '—',
          firstName: user?.firstName ?? '',
          lastName: user?.lastName ?? '',
        };
      }),
    );
  }

  /** Добавляет участника по email (только владелец). */
  async addMember(
    projectId: string,
    ownerId: string,
    email: string,
    role: AssignableProjectRole,
  ): Promise<ProjectMemberEntity> {
    await this.assertRole(projectId, ownerId, 'owner');
    const user = await this.users.findByEmail(email);
    if (!user) throw new NotFoundException('Пользователь с таким email не найден');

    const project = (await this.projects.findOne({ where: { id: projectId } }))!;
    if (user.id === project.ownerId) {
      throw new ConflictException('Владелец уже имеет полный доступ');
    }
    const existing = await this.members.findOne({
      where: { projectId, userId: user.id },
    });
    if (existing) throw new ConflictException('Пользователь уже участник проекта');

    return this.members.save(
      this.members.create({ projectId, userId: user.id, role }),
    );
  }

  /** Меняет роль участника (только владелец; роль владельца менять нельзя). */
  async updateMember(
    projectId: string,
    ownerId: string,
    memberUserId: string,
    role: AssignableProjectRole,
  ): Promise<ProjectMemberEntity> {
    await this.assertRole(projectId, ownerId, 'owner');
    const project = (await this.projects.findOne({ where: { id: projectId } }))!;
    if (memberUserId === project.ownerId) {
      throw new ForbiddenException('Нельзя менять роль владельца');
    }
    const membership = await this.members.findOne({
      where: { projectId, userId: memberUserId },
    });
    if (!membership) throw new NotFoundException('Участник не найден');
    membership.role = role;
    return this.members.save(membership);
  }

  /** Удаляет участника (только владелец; владельца удалить нельзя). */
  async removeMember(
    projectId: string,
    ownerId: string,
    memberUserId: string,
  ): Promise<void> {
    await this.assertRole(projectId, ownerId, 'owner');
    const project = (await this.projects.findOne({ where: { id: projectId } }))!;
    if (memberUserId === project.ownerId) {
      throw new ForbiddenException('Нельзя удалить владельца проекта');
    }
    await this.members.delete({ projectId, userId: memberUserId });
  }
}
