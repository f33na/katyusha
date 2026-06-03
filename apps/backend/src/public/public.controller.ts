import { Controller, Get, Param, Query } from '@nestjs/common';
import type { Entry } from '@katyusha/model';
import { PublicService } from './public.service';

/** Включает черновики, только если задан CONTENT_PREVIEW_TOKEN и он совпал. */
function isPreview(token?: string): boolean {
  const secret = process.env.CONTENT_PREVIEW_TOKEN;
  return Boolean(secret) && token === secret;
}

@Controller('public')
export class PublicController {
  constructor(private readonly publicContent: PublicService) {}

  @Get(':projectSlug/:collectionKey')
  async list(
    @Param('projectSlug') projectSlug: string,
    @Param('collectionKey') collectionKey: string,
    @Query('preview') preview?: string,
  ): Promise<Entry[]> {
    const rows = await this.publicContent.listPublished(
      projectSlug,
      collectionKey,
      isPreview(preview),
    );
    return rows.map((e) => e.toModel());
  }

  @Get(':projectSlug/:collectionKey/:entrySlug')
  async one(
    @Param('projectSlug') projectSlug: string,
    @Param('collectionKey') collectionKey: string,
    @Param('entrySlug') entrySlug: string,
    @Query('preview') preview?: string,
  ): Promise<Entry> {
    const entry = await this.publicContent.getPublished(
      projectSlug,
      collectionKey,
      entrySlug,
      isPreview(preview),
    );
    return entry.toModel();
  }
}
