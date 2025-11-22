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
import { Category } from './Category';
import { User } from './User';

/**
 * Task entity for todo items with comprehensive features
 */
@Entity('Tasks')
@Index(['userId'])
@Index(['categoryId'])
@Index(['userId', 'dueDate'])
@Index(['userId', 'isCompleted'])
@Index(['userId', 'priority'])
@Index(['updatedAt']) // For sync queries
export class Task {
  @PrimaryColumn('uuid')
  id!: string;

  @Column('uuid')
  userId!: string;

  @Column('uuid')
  categoryId!: string;

  @Column('nvarchar', { length: 200 })
  title!: string;

  @Column('nvarchar', { length: 1000, nullable: true })
  description?: string;

  @Column('nvarchar', {
    length: 10,
    default: 'medium',
    transformer: {
      to: (value: 'low' | 'medium' | 'high') => value,
      from: (value: string) => value as 'low' | 'medium' | 'high',
    },
  })
  priority!: 'low' | 'medium' | 'high';

  @Column('int', { nullable: true })
  estimatedMinutes?: number;

  @Column('int', { default: 3 })
  energyLevel!: number;

  @Column('datetime', { nullable: true })
  dueDate?: Date;

  @Column('bit', { default: false })
  isCompleted!: boolean;

  @Column('datetime', { nullable: true })
  completedAt?: Date;

  @Column('bit', { default: false })
  isRecurring!: boolean;

  @Column('nvarchar', {
    nullable: true,
    transformer: {
      to: (value: any) => (value ? JSON.stringify(value) : null),
      from: (value: string) => (value ? JSON.parse(value) : null),
    },
  })
  recurringPattern?: {
    type: 'daily' | 'weekly' | 'monthly' | 'custom';
    interval: number;
    daysOfWeek?: number[];
    dayOfMonth?: number;
    endDate?: Date;
  };

  @Column('nvarchar', {
    transformer: {
      to: (value: string[]) => JSON.stringify(value || []),
      from: (value: string) => (value ? JSON.parse(value) : []),
    },
    default: '[]',
  })
  tags!: string[];

  @Column('float', { nullable: true })
  position?: number;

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

  @ManyToOne(() => Category, { onDelete: 'NO ACTION' })
  @JoinColumn({ name: 'categoryId' })
  category!: Category;
}
