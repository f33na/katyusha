import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CollectionsService } from '../collections/collections.service';
import { EntryEntity } from './entry.entity';
import { CreateEntryDto } from './dto/create-entry.dto';
import { UpdateEntryDto } from './dto/update-entry.dto';
import { validateEntryData } from './validate-entry-data';

@Injectable()
export class EntriesService {
  constructor(
    @InjectRepository(EntryEntity)
    private readonly entries: Repository<EntryEntity>,
    private readonly collections: CollectionsService,
  ) {}

  async findAllForCollection(
    collectionId: string,
    userId: string,
  ): Promise<EntryEntity[]> {
    await this.collections.findOneForUser(collectionId, userId); // доступ
    return this.entries.find({
      where: { collectionId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOneForUser(id: string, userId: string): Promise<EntryEntity> {
    const entry = await this.entries.findOne({ where: { id } });
    if (!entry) throw new NotFoundException('Запись не найдена');
    await this.collections.findOneForUser(entry.collectionId, userId);
    return entry;
  }

  async create(
    collectionId: string,
    dto: CreateEntryDto,
    userId: string,
  ): Promise<EntryEntity> {
    const collection = await this.collections.assertCanEdit(
      collectionId,
      userId,
    );
    validateEntryData(dto.data, collection.fields);

    const status = dto.status ?? 'draft';
    return this.entries.save(
      this.entries.create({
        collectionId,
        slug: dto.slug ?? null,
        status,
        data: dto.data,
        publishedAt: status === 'published' ? new Date() : null,
      }),
    );
  }

  async update(
    id: string,
    dto: UpdateEntryDto,
    userId: string,
  ): Promise<EntryEntity> {
    const entry = await this.entries.findOne({ where: { id } });
    if (!entry) throw new NotFoundException('Запись не найдена');
    const collection = await this.collections.assertCanEdit(
      entry.collectionId,
      userId,
    );

    if (dto.data) {
      validateEntryData(dto.data, collection.fields);
      entry.data = dto.data;
    }
    if (dto.slug !== undefined) entry.slug = dto.slug || null;
    if (dto.status && dto.status !== entry.status) {
      entry.status = dto.status;
      entry.publishedAt =
        dto.status === 'published' ? (entry.publishedAt ?? new Date()) : null;
    }

    return this.entries.save(entry);
  }

  async remove(id: string, userId: string): Promise<void> {
    const entry = await this.entries.findOne({ where: { id } });
    if (!entry) throw new NotFoundException('Запись не найдена');
    await this.collections.assertCanEdit(entry.collectionId, userId);
    await this.entries.remove(entry);
  }
}
