import { IsIn } from 'class-validator';
import type {
  AssignableProjectRole,
  UpdateProjectMemberDto as IUpdateProjectMemberDto,
} from '@katyusha/model';

const ASSIGNABLE: AssignableProjectRole[] = ['editor', 'viewer'];

export class UpdateMemberDto implements IUpdateProjectMemberDto {
  @IsIn(ASSIGNABLE)
  role: AssignableProjectRole;
}
