import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectsService } from '../projects/projects.service';
import { CollectionEntity } from './collection.entity';
import { CreateCollectionDto } from './dto/create-collection.dto';
import { UpdateCollectionDto } from './dto/update-collection.dto';

@Injectable()
export class CollectionsService {
  constructor(
    @InjectRepository(CollectionEntity)
    private readonly collections: Repository<CollectionEntity>,
    private readonly projects: ProjectsService,
  ) {}

  async findAllForProject(
    projectId: string,
    userId: string,
  ): Promise<CollectionEntity[]> {
    await this.projects.findOneForUser(projectId, userId); // проверка доступа
    return this.collections.find({
      where: { projectId },
      order: { createdAt: 'ASC' },
    });
  }

  /** Коллекция с проверкой доступа пользователя к её проекту. */
  async findOneForUser(
    id: string,
    userId: string,
  ): Promise<CollectionEntity> {
    const collection = await this.collections.findOne({ where: { id } });
    if (!collection) throw new NotFoundException('Коллекция не найдена');
    await this.projects.findOneForUser(collection.projectId, userId);
    return collection;
  }

  /** Коллекция с проверкой прав на редактирование (editor+). */
  async assertCanEdit(id: string, userId: string): Promise<CollectionEntity> {
    const collection = await this.collections.findOne({ where: { id } });
    if (!collection) throw new NotFoundException('Коллекция не найдена');
    await this.projects.assertRole(collection.projectId, userId, 'editor');
    return collection;
  }

  async create(
    projectId: string,
    dto: CreateCollectionDto,
    userId: string,
  ): Promise<CollectionEntity> {
    await this.projects.assertRole(projectId, userId, 'editor');
    const existing = await this.collections.findOne({
      where: { projectId, key: dto.key },
    });
    if (existing) {
      throw new ConflictException('key коллекции в проекте уже занят');
    }
    return this.collections.save(
      this.collections.create({
        projectId,
        key: dto.key,
        name: dto.name,
        fields: dto.fields,
      }),
    );
  }

  async update(
    id: string,
    dto: UpdateCollectionDto,
    userId: string,
  ): Promise<CollectionEntity> {
    const collection = await this.assertCanEdit(id, userId);
    Object.assign(collection, {
      name: dto.name ?? collection.name,
      fields: dto.fields ?? collection.fields,
    });
    return this.collections.save(collection);
  }

  async remove(id: string, userId: string): Promise<void> {
    const collection = await this.assertCanEdit(id, userId);
    await this.collections.remove(collection);
  }
}
