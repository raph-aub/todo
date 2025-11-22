import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './User';

/**
 * Daily statistics entity for productivity analytics
 */
@Entity('DailyStats')
@Index(['userId', 'date'])
@Unique('UK_DailyStats_UserId_Date', ['userId', 'date'])
export class DailyStats {
  @PrimaryColumn('uuid')
  id!: string;

  @Column('uuid')
  userId!: string;

  @Column('date')
  date!: Date;

  @Column('int', { default: 0 })
  totalTasks!: number;

  @Column('int', { default: 0 })
  completedTasks!: number;

  @Column('int', { default: 0 })
  totalEstimatedMinutes!: number;

  @Column('int', { default: 0 })
  totalEnergyPoints!: number;

  @Column('int', { nullable: true })
  actualMinutesSpent?: number;

  @Column('nvarchar', {
    transformer: {
      to: (value: string[]) => JSON.stringify(value || []),
      from: (value: string) => (value ? JSON.parse(value) : []),
    },
    default: '[]',
  })
  categoriesUsed!: string[];

  @Column('float', { nullable: true })
  averageCompletionTime?: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // Relationships
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;

  /**
   * Calculate completion percentage
   */
  get completionPercentage(): number {
    if (this.totalTasks === 0) return 0;
    return Math.round((this.completedTasks / this.totalTasks) * 100);
  }

  /**
   * Calculate average energy per task
   */
  get averageEnergyPerTask(): number {
    if (this.totalTasks === 0) return 0;
    return Math.round((this.totalEnergyPoints / this.totalTasks) * 10) / 10;
  }

  /**
   * Calculate productivity score (0-100)
   */
  get productivityScore(): number {
    const completionWeight = 0.4;
    const efficiencyWeight = 0.3;
    const consistencyWeight = 0.3;

    const completionScore = this.completionPercentage;

    // Efficiency: actual vs estimated time (if available)
    let efficiencyScore = 50; // Default neutral score
    if (this.actualMinutesSpent && this.totalEstimatedMinutes > 0) {
      const ratio = this.actualMinutesSpent / this.totalEstimatedMinutes;
      // Optimal ratio is around 0.9-1.1 (90%-110% of estimate)
      if (ratio >= 0.9 && ratio <= 1.1) {
        efficiencyScore = 100;
      } else if (ratio < 0.9) {
        efficiencyScore = Math.max(50, 100 - (0.9 - ratio) * 200);
      } else {
        efficiencyScore = Math.max(0, 100 - (ratio - 1.1) * 100);
      }
    }

    // Consistency: energy level utilization
    const consistencyScore = this.averageEnergyPerTask * 20; // Scale 1-5 to 20-100

    const score =
      completionScore * completionWeight +
      efficiencyScore * efficiencyWeight +
      consistencyScore * consistencyWeight;

    return Math.round(score);
  }
}
