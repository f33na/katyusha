import { IsIn, IsObject, IsOptional, IsString } from 'class-validator';
import type {
  EntryStatus,
  UpdateEntryDto as UpdateEntryModel,
} from '@katyusha/model';

export class UpdateEntryDto implements UpdateEntryModel {
  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsIn(['draft', 'published'])
  status?: EntryStatus;

  @IsOptional()
  @IsObject()
  data?: Record<string, unknown>;
}
