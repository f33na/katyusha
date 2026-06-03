import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectEntity } from '../projects/project.entity';
import { CollectionEntity } from '../collections/collection.entity';
import { EntryEntity } from '../entries/entry.entity';

/**
 * Публичное read-only чтение опубликованного контента по slug проекта и key коллекции.
 * Без авторизации — отдаёт только записи со статусом published.
 */
@Injectable()
export class PublicService {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly projects: Repository<ProjectEntity>,
    @InjectRepository(CollectionEntity)
    private readonly collections: Repository<CollectionEntity>,
    @InjectRepository(EntryEntity)
    private readonly entries: Repository<EntryEntity>,
  ) {}

  private async resolveCollection(
    projectSlug: string,
    collectionKey: string,
  ): Promise<CollectionEntity> {
    const project = await this.projects.findOne({
      where: { slug: projectSlug },
    });
    if (!project) throw new NotFoundException('Проект не найден');

    const collection = await this.collections.findOne({
      where: { projectId: project.id, key: collectionKey },
    });
    if (!collection) throw new NotFoundException('Коллекция не найдена');

    return collection;
  }

  async listPublished(
    projectSlug: string,
    collectionKey: string,
  ): Promise<EntryEntity[]> {
    const collection = await this.resolveCollection(projectSlug, collectionKey);
    return this.entries.find({
      where: { collectionId: collection.id, status: 'published' },
      order: { createdAt: 'ASC' },
    });
  }

  async getPublished(
    projectSlug: string,
    collectionKey: string,
    entrySlug: string,
  ): Promise<EntryEntity> {
    const collection = await this.resolveCollection(projectSlug, collectionKey);
    const entry = await this.entries.findOne({
      where: { collectionId: collection.id, slug: entrySlug, status: 'published' },
    });
    if (!entry) throw new NotFoundException('Запись не найдена');
    return entry;
  }
}
