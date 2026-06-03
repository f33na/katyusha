import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectEntity } from '../projects/project.entity';
import { CollectionEntity } from '../collections/collection.entity';
import { EntryEntity } from '../entries/entry.entity';
import { PublicService } from './public.service';
import { PublicController } from './public.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProjectEntity, CollectionEntity, EntryEntity]),
  ],
  providers: [PublicService],
  controllers: [PublicController],
})
export class PublicModule {}
