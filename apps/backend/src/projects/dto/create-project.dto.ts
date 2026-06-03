import { IsOptional, IsString, Matches, MinLength } from 'class-validator';
import type { CreateProjectDto as CreateProjectModel } from '@katyusha/model';

export class CreateProjectDto implements CreateProjectModel {
  @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'slug: только строчные латинские буквы, цифры и дефис',
  })
  slug: string;

  @IsOptional()
  @IsString()
  domain?: string;
}
