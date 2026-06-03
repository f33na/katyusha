import { IsIn, IsObject, IsOptional, IsString } from 'class-validator';
import type {
  CreateEntryDto as CreateEntryModel,
  EntryStatus,
} from '@katyusha/model';

export class CreateEntryDto implements CreateEntryModel {
  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsIn(['draft', 'published'])
  status?: EntryStatus;

  @IsObject()
  data: Record<string, unknown>;
}
