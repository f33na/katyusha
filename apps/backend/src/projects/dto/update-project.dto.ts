import { IsIn, IsOptional, IsString, Matches, MinLength } from 'class-validator';
import type {
  ProjectStatus,
  UpdateProjectDto as UpdateProjectModel,
} from '@katyusha/model';

export class UpdateProjectDto implements UpdateProjectModel {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'slug: только строчные латинские буквы, цифры и дефис',
  })
  slug?: string;

  @IsOptional()
  @IsString()
  domain?: string;

  @IsOptional()
  @IsIn(['active', 'archived'])
  status?: ProjectStatus;
}
