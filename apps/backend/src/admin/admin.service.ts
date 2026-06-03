import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { AdminStats } from '@katyusha/model';
import { UserEntity } from '../users/user.entity';
import { ProjectEntity } from '../projects/project.entity';
import { CollectionEntity } from '../collections/collection.entity';
import { EntryEntity } from '../entries/entry.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly users: Repository<UserEntity>,
    @InjectRepository(ProjectEntity)
    private readonly projects: Repository<ProjectEntity>,
    @InjectRepository(CollectionEntity)
    private readonly collections: Repository<CollectionEntity>,
    @InjectRepository(EntryEntity)
    private readonly entries: Repository<EntryEntity>,
  ) {}

  async stats(): Promise<AdminStats> {
    const [users, projects, collections, entries, publishedEntries] =
      await Promise.all([
        this.users.count(),
        this.projects.count(),
        this.collections.count(),
        this.entries.count(),
        this.entries.count({ where: { status: 'published' } }),
      ]);
    return { users, projects, collections, entries, publishedEntries };
  }
}
