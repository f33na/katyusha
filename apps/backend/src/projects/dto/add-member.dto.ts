import { IsEmail, IsIn } from 'class-validator';
import type {
  AddProjectMemberDto as IAddProjectMemberDto,
  AssignableProjectRole,
} from '@katyusha/model';

const ASSIGNABLE: AssignableProjectRole[] = ['editor', 'viewer'];

export class AddMemberDto implements IAddProjectMemberDto {
  @IsEmail()
  email: string;

  @IsIn(ASSIGNABLE)
  role: AssignableProjectRole;
}
