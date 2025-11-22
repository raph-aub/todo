import { z } from 'zod';

/**
 * Daily statistics schema for productivity analytics
 */
export const DailyStatsSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  date: z.date(),
  totalTasks: z.number().int().min(0),
  completedTasks: z.number().int().min(0),
  totalEstimatedMinutes: z.number().int().min(0),
  totalEnergyPoints: z.number().int().min(0),
  actualMinutesSpent: z.number().int().min(0).optional(),
  categoriesUsed: z.array(z.string().uuid()),
  averageCompletionTime: z.number().optional(), // In hours
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
});

export type DailyStats = z.infer<typeof DailyStatsSchema>;

/**
 * Input schema for creating daily stats
 */
export const CreateDailyStatsSchema = DailyStatsSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateDailyStats = z.infer<typeof CreateDailyStatsSchema>;

/**
 * Input schema for updating daily stats
 */
export const UpdateDailyStatsSchema = DailyStatsSchema.partial().omit({
  id: true,
  userId: true,
  date: true,
  createdAt: true,
});

export type UpdateDailyStats = z.infer<typeof UpdateDailyStatsSchema>;

/**
 * Schema for analytics time periods
 */
export const AnalyticsPeriodSchema = z.object({
  startDate: z.date(),
  endDate: z.date(),
  granularity: z.enum(['day', 'week', 'month']).default('day'),
});

export type AnalyticsPeriod = z.infer<typeof AnalyticsPeriodSchema>;

/**
 * Schema for capacity warnings
 */
export const CapacityWarningSchema = z.object({
  type: z.enum(['time', 'energy', 'both']),
  currentValue: z.number(),
  maxValue: z.number(),
  percentage: z.number(),
  severity: z.enum(['warning', 'danger']),
  message: z.string(),
});

export type CapacityWarning = z.infer<typeof CapacityWarningSchema>;
