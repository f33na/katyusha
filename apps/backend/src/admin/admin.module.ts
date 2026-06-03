import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '../users/user.entity';
import { ProjectEntity } from '../projects/project.entity';
import { CollectionEntity } from '../collections/collection.entity';
import { EntryEntity } from '../entries/entry.entity';
import { ProjectsModule } from '../projects/projects.module';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      ProjectEntity,
      CollectionEntity,
      EntryEntity,
    ]),
    ProjectsModule,
  ],
  providers: [AdminService],
  controllers: [AdminController],
})
export class AdminModule {}
