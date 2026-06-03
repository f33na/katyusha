import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Project as ProjectModel, ProjectStatus } from '@katyusha/model';

@Entity('projects')
export class ProjectEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Index({ unique: true })
  @Column()
  slug: string;

  @Column({ type: 'varchar', nullable: true })
  domain: string | null;

  @Column('uuid')
  ownerId: string;

  @Column({ type: 'varchar', default: 'active' })
  status: ProjectStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  toModel(): ProjectModel {
    return {
      id: this.id,
      name: this.name,
      slug: this.slug,
      domain: this.domain ?? undefined,
      ownerId: this.ownerId,
      status: this.status,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }
}
