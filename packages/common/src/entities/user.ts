import { z } from 'zod';

/**
 * User entity schema for device-based authentication and settings
 */
export const UserSchema = z.object({
  id: z.string().uuid(),
  deviceId: z.string().uuid(),
  username: z.string().min(1).max(50).optional(),
  email: z.string().email().optional(),
  settings: z
    .object({
      theme: z.enum(['light', 'dark', 'custom']).default('light'),
      maxDailyHours: z.number().min(1).max(24).default(8),
      maxDailyEnergy: z.number().min(1).max(50).default(20),
      defaultCategoryId: z.string().uuid().optional(),
      notificationsEnabled: z.boolean().default(true),
      syncEnabled: z.boolean().default(false),
      language: z.string().default('en'),
      customTheme: z
        .object({
          primaryColor: z.string().regex(/^#[0-9A-F]{6}$/i),
          backgroundColor: z.string().regex(/^#[0-9A-F]{6}$/i),
          textColor: z.string().regex(/^#[0-9A-F]{6}$/i),
          fontFamily: z.string(),
          fontSize: z.enum(['small', 'medium', 'large']).default('medium'),
          backgroundImage: z.string().url().optional(),
        })
        .optional(),
    })
    .default({}),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
  lastSyncAt: z.date().optional(),
});

export type User = z.infer<typeof UserSchema>;

/**
 * Input schema for creating a new user
 */
export const CreateUserSchema = UserSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateUser = z.infer<typeof CreateUserSchema>;

/**
 * Input schema for updating a user
 */
export const UpdateUserSchema = UserSchema.partial().omit({
  id: true,
  deviceId: true,
  createdAt: true,
});

export type UpdateUser = z.infer<typeof UpdateUserSchema>;
