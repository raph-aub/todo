import { z } from 'zod';

/**
 * Sync log schema for tracking entity changes across devices
 */
export const SyncLogSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  deviceId: z.string().uuid(),
  entityType: z.enum(['task', 'category', 'user', 'analytics']),
  entityId: z.string().uuid(),
  action: z.enum(['create', 'update', 'delete']),
  changes: z.record(z.any()), // JSON field storing what changed
  timestamp: z.date().default(() => new Date()),
  syncedAt: z.date().optional(),
  conflictResolution: z.enum(['local_wins', 'remote_wins', 'manual']).optional(),
});

export type SyncLog = z.infer<typeof SyncLogSchema>;

/**
 * Input schema for creating sync log entries
 */
export const CreateSyncLogSchema = SyncLogSchema.omit({
  id: true,
  timestamp: true,
  syncedAt: true,
});

export type CreateSyncLog = z.infer<typeof CreateSyncLogSchema>;

/**
 * Schema for sync conflicts
 */
export const SyncConflictSchema = z.object({
  entityType: z.enum(['task', 'category', 'user', 'analytics']),
  entityId: z.string().uuid(),
  localVersion: z.number().int().min(1),
  remoteVersion: z.number().int().min(1),
  localChanges: z.record(z.any()),
  remoteChanges: z.record(z.any()),
  conflictFields: z.array(z.string()),
  timestamp: z.date(),
});

export type SyncConflict = z.infer<typeof SyncConflictSchema>;

/**
 * Schema for sync status
 */
export const SyncStatusSchema = z.object({
  lastSyncAt: z.date().optional(),
  pendingChanges: z.number().int().min(0),
  conflictsCount: z.number().int().min(0),
  isOnline: z.boolean(),
  isSyncing: z.boolean(),
  lastError: z.string().optional(),
});

export type SyncStatus = z.infer<typeof SyncStatusSchema>;
