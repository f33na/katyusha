import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Collection as CollectionModel, FieldDef } from '@katyusha/model';

@Entity('collections')
@Index(['projectId', 'key'], { unique: true })
export class CollectionEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  projectId: string;

  @Column()
  key: string;

  @Column()
  name: string;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  fields: FieldDef[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  toModel(): CollectionModel {
    return {
      id: this.id,
      projectId: this.projectId,
      key: this.key,
      name: this.name,
      fields: this.fields,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }
}
