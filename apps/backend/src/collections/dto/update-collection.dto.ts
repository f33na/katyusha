import { Type } from 'class-transformer';
import {
  IsArray,
  IsOptional,
  IsString,
  MinLength,
  ValidateNested,
} from 'class-validator';
import type { UpdateCollectionDto as UpdateCollectionModel } from '@katyusha/model';
import { FieldDefDto } from './field-def.dto';

export class UpdateCollectionDto implements UpdateCollectionModel {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FieldDefDto)
  fields?: FieldDefDto[];
}
