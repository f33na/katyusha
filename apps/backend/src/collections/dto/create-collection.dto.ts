import { Type } from 'class-transformer';
import {
  IsArray,
  IsString,
  Matches,
  MinLength,
  ValidateNested,
} from 'class-validator';
import type { CreateCollectionDto as CreateCollectionModel } from '@katyusha/model';
import { FieldDefDto } from './field-def.dto';

export class CreateCollectionDto implements CreateCollectionModel {
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'key: только строчные латинские буквы, цифры и дефис',
  })
  key: string;

  @IsString()
  @MinLength(2)
  name: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FieldDefDto)
  fields: FieldDefDto[];
}
