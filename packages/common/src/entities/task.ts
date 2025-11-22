import { z } from 'zod';

/**
 * Recurring pattern schema for task repetition
 */
export const RecurringPatternSchema = z.object({
  type: z.enum(['daily', 'weekly', 'monthly', 'custom']),
  interval: z.number().int().min(1), // Every N days/weeks/months
  daysOfWeek: z.array(z.number().int().min(0).max(6)).optional(), // 0=Sunday, 6=Saturday
  dayOfMonth: z.number().int().min(1).max(31).optional(),
  endDate: z.date().optional(),
});

export type RecurringPattern = z.infer<typeof RecurringPatternSchema>;

/**
 * Task entity schema for todo items with comprehensive features
 */
export const TaskSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  categoryId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  estimatedMinutes: z.number().int().min(1).max(1440).optional(), // Max 24 hours
  energyLevel: z.number().int().min(1).max(5).default(3),
  dueDate: z.date().optional(),
  isCompleted: z.boolean().default(false),
  completedAt: z.date().optional(),
  isRecurring: z.boolean().default(false),
  recurringPattern: RecurringPatternSchema.optional(),
  tags: z.array(z.string().max(30)).default([]),
  position: z.number().optional(), // For manual sorting
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
  syncStatus: z.enum(['synced', 'pending', 'conflict']).default('pending'),
  version: z.number().int().min(1).default(1),
});

export type Task = z.infer<typeof TaskSchema>;

/**
 * Input schema for creating a new task
 */
export const CreateTaskSchema = TaskSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  syncStatus: true,
  version: true,
}).refine(
  data => {
    // If isRecurring is true, recurringPattern must be provided
    if (data.isRecurring && !data.recurringPattern) {
      return false;
    }
    return true;
  },
  {
    message: 'recurringPattern is required when isRecurring is true',
    path: ['recurringPattern'],
  },
);

export type CreateTask = z.infer<typeof CreateTaskSchema>;

/**
 * Input schema for updating a task
 */
export const UpdateTaskSchema = TaskSchema.partial()
  .omit({
    id: true,
    userId: true,
    createdAt: true,
  })
  .refine(
    data => {
      // If isCompleted is true, completedAt should be set
      if (data.isCompleted === true && !data.completedAt) {
        return false;
      }
      return true;
    },
    {
      message: 'completedAt must be set when isCompleted is true',
      path: ['completedAt'],
    },
  );

export type UpdateTask = z.infer<typeof UpdateTaskSchema>;

/**
 * Schema for task completion toggle
 */
export const TaskCompletionSchema = z.object({
  isCompleted: z.boolean(),
  completedAt: z.date().optional(),
});

export type TaskCompletion = z.infer<typeof TaskCompletionSchema>;

/**
 * Schema for task filtering
 */
export const TaskFilterSchema = z.object({
  categoryId: z.string().uuid().optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  isCompleted: z.boolean().optional(),
  energyLevel: z.number().int().min(1).max(5).optional(),
  dueDate: z
    .object({
      from: z.date().optional(),
      to: z.date().optional(),
    })
    .optional(),
  tags: z.array(z.string()).optional(),
  search: z.string().optional(),
});

export type TaskFilter = z.infer<typeof TaskFilterSchema>;
