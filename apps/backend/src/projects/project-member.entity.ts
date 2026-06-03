import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type {
  ProjectMember as ProjectMemberModel,
  ProjectRole,
} from '@katyusha/model';

@Entity('project_members')
@Index(['projectId', 'userId'], { unique: true })
export class ProjectMemberEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  projectId: string;

  @Column('uuid')
  userId: string;

  @Column({ type: 'varchar', default: 'viewer' })
  role: ProjectRole;

  @CreateDateColumn()
  createdAt: Date;

  toModel(): ProjectMemberModel {
    return {
      id: this.id,
      projectId: this.projectId,
      userId: this.userId,
      role: this.role,
      createdAt: this.createdAt.toISOString(),
    };
  }
}
