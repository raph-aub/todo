import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './User';

/**
 * Category entity for task organization with emojis and colors
 */
@Entity('Categories')
@Index(['userId'])
@Index(['userId', 'sortOrder'])
@Index(['userId', 'isDefault'], { where: 'isDefault = 1' })
export class Category {
  @PrimaryColumn('uuid')
  id!: string;

  @Column('uuid')
  userId!: string;

  @Column('nvarchar', { length: 50 })
  name!: string;

  @Column('nvarchar', { length: 10 })
  emoji!: string;

  @Column('nvarchar', { length: 7 })
  color!: string;

  @Column('bit', { default: false })
  isDefault!: boolean;

  @Column('int')
  sortOrder!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column('nvarchar', {
    length: 20,
    default: 'pending',
    transformer: {
      to: (value: 'synced' | 'pending' | 'conflict') => value,
      from: (value: string) => value as 'synced' | 'pending' | 'conflict',
    },
  })
  syncStatus!: 'synced' | 'pending' | 'conflict';

  @Column('int', { default: 1 })
  version!: number;

  // Relationships
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;
}
