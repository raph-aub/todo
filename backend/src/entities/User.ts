import { Column, CreateDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from 'typeorm';

/**
 * User entity for device-based authentication and settings
 */
@Entity('Users')
@Index(['deviceId'], { unique: true })
export class User {
  @PrimaryColumn('uuid')
  id!: string;

  @Column('uuid', { unique: true })
  deviceId!: string;

  @Column('nvarchar', { length: 50, nullable: true })
  username?: string;

  @Column('nvarchar', { length: 255, nullable: true })
  email?: string;

  @Column('nvarchar', {
    transformer: {
      to: (value: any) => JSON.stringify(value),
      from: (value: string) => (value ? JSON.parse(value) : {}),
    },
    default: '{}',
  })
  settings!: {
    theme: 'light' | 'dark' | 'custom';
    maxDailyHours: number;
    maxDailyEnergy: number;
    defaultCategoryId?: string;
    notificationsEnabled: boolean;
    syncEnabled: boolean;
    language: string;
    customTheme?: {
      primaryColor: string;
      backgroundColor: string;
      textColor: string;
      fontFamily: string;
      fontSize: 'small' | 'medium' | 'large';
      backgroundImage?: string;
    };
  };

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column('datetime', { nullable: true })
  lastSyncAt?: Date;

  /**
   * Constructor to initialize default settings
   */
  constructor() {
    this.settings = {
      theme: 'light',
      maxDailyHours: 8,
      maxDailyEnergy: 20,
      notificationsEnabled: true,
      syncEnabled: false,
      language: 'en',
    };
  }
}
