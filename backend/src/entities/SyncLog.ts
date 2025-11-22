import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { User } from './User';

/**
 * Sync log entity for tracking entity changes across devices
 */
@Entity('SyncLog')
@Index(['userId', 'timestamp'])
@Index(['deviceId'])
@Index(['entityType', 'entityId'])
@Index(['syncedAt'])
export class SyncLog {
  @PrimaryColumn('uuid')
  id!: string;

  @Column('uuid')
  userId!: string;

  @Column('uuid')
  deviceId!: string;

  @Column('nvarchar', {
    length: 20,
    transformer: {
      to: (value: 'task' | 'category' | 'user' | 'analytics') => value,
      from: (value: string) => value as 'task' | 'category' | 'user' | 'analytics',
    },
  })
  entityType!: 'task' | 'category' | 'user' | 'analytics';

  @Column('uuid')
  entityId!: string;

  @Column('nvarchar', {
    length: 10,
    transformer: {
      to: (value: 'create' | 'update' | 'delete') => value,
      from: (value: string) => value as 'create' | 'update' | 'delete',
    },
  })
  action!: 'create' | 'update' | 'delete';

  @Column('nvarchar', {
    transformer: {
      to: (value: Record<string, any>) => JSON.stringify(value || {}),
      from: (value: string) => (value ? JSON.parse(value) : {}),
    },
    default: '{}',
  })
  changes!: Record<string, any>;

  @Column('datetime', { default: () => 'CURRENT_TIMESTAMP' })
  timestamp!: Date;

  @Column('datetime', { nullable: true })
  syncedAt?: Date;

  @Column('nvarchar', {
    length: 20,
    nullable: true,
    transformer: {
      to: (value?: 'local_wins' | 'remote_wins' | 'manual') => value,
      from: (value: string) => value as 'local_wins' | 'remote_wins' | 'manual' | undefined,
    },
  })
  conflictResolution?: 'local_wins' | 'remote_wins' | 'manual';

  // Relationships
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;

  /**
   * Mark this log entry as synced
   */
  markAsSynced(): void {
    this.syncedAt = new Date();
  }

  /**
   * Check if this entry has been synced
   */
  get isSynced(): boolean {
    return this.syncedAt !== null && this.syncedAt !== undefined;
  }

  /**
   * Check if this entry represents a conflict
   */
  get isConflict(): boolean {
    return this.conflictResolution !== null && this.conflictResolution !== undefined;
  }

  /**
   * Get human-readable action description
   */
  get actionDescription(): string {
    const entityName = this.entityType.charAt(0).toUpperCase() + this.entityType.slice(1);
    const actionName = this.action.charAt(0).toUpperCase() + this.action.slice(1);
    return `${actionName} ${entityName}`;
  }
}
