import { Controller, Get, Param } from '@nestjs/common';
import type { Entry } from '@katyusha/model';
import { PublicService } from './public.service';

@Controller('public')
export class PublicController {
  constructor(private readonly publicContent: PublicService) {}

  @Get(':projectSlug/:collectionKey')
  async list(
    @Param('projectSlug') projectSlug: string,
    @Param('collectionKey') collectionKey: string,
  ): Promise<Entry[]> {
    const rows = await this.publicContent.listPublished(
      projectSlug,
      collectionKey,
    );
    return rows.map((e) => e.toModel());
  }

  @Get(':projectSlug/:collectionKey/:entrySlug')
  async one(
    @Param('projectSlug') projectSlug: string,
    @Param('collectionKey') collectionKey: string,
    @Param('entrySlug') entrySlug: string,
  ): Promise<Entry> {
    const entry = await this.publicContent.getPublished(
      projectSlug,
      collectionKey,
      entrySlug,
    );
    return entry.toModel();
  }
}
