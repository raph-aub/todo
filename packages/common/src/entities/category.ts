import { z } from 'zod';

/**
 * Category entity schema for task organization with emojis and colors
 */
export const CategorySchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  name: z.string().min(1).max(50),
  emoji: z.string().regex(/^\p{Emoji}$/u), // Unicode emoji validation
  color: z.string().regex(/^#[0-9A-F]{6}$/i),
  isDefault: z.boolean().default(false),
  sortOrder: z.number().int().min(0),
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
  syncStatus: z.enum(['synced', 'pending', 'conflict']).default('pending'),
  version: z.number().int().min(1).default(1),
});

export type Category = z.infer<typeof CategorySchema>;

/**
 * Input schema for creating a new category
 */
export const CreateCategorySchema = CategorySchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  syncStatus: true,
  version: true,
});

export type CreateCategory = z.infer<typeof CreateCategorySchema>;

/**
 * Input schema for updating a category
 */
export const UpdateCategorySchema = CategorySchema.partial().omit({
  id: true,
  userId: true,
  createdAt: true,
});

export type UpdateCategory = z.infer<typeof UpdateCategorySchema>;

/**
 * Schema for category sort order updates
 */
export const CategorySortSchema = z.object({
  id: z.string().uuid(),
  sortOrder: z.number().int().min(0),
});

export type CategorySort = z.infer<typeof CategorySortSchema>;
