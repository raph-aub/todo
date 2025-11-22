// Re-export all entity schemas and types
export * from '../entities/analytics';
export * from '../entities/category';
export * from '../entities/sync';
export * from '../entities/task';
export * from '../entities/user';

/**
 * Common API response wrapper
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    hasMore?: boolean;
  };
}

/**
 * Pagination parameters
 */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Common error types
 */
export type ApiErrorType =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'CONFLICT'
  | 'INTERNAL_ERROR'
  | 'SYNC_CONFLICT'
  | 'OFFLINE_ERROR';

/**
 * API error structure
 */
export interface ApiError {
  type: ApiErrorType;
  message: string;
  field?: string;
  code?: string;
  details?: Record<string, any>;
}

/**
 * Device information
 */
export interface DeviceInfo {
  id: string;
  name: string;
  type: 'desktop' | 'mobile' | 'tablet' | 'unknown';
  os: string;
  browser: string;
  lastSeen: Date;
}

/**
 * Authentication token payload
 */
export interface TokenPayload {
  userId: string;
  deviceId: string;
  exp: number;
  iat: number;
}

/**
 * Theme configuration
 */
export interface ThemeConfig {
  mode: 'light' | 'dark';
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  fontSize: 'small' | 'medium' | 'large';
  backgroundImage?: string;
}

/**
 * Notification configuration
 */
export interface NotificationConfig {
  enabled: boolean;
  dueDateReminders: boolean;
  dailySummary: boolean;
  weeklyReview: boolean;
  completionCelebration: boolean;
}

/**
 * Export format types
 */
export type ExportFormat = 'json' | 'csv' | 'markdown' | 'pdf';

/**
 * Backup configuration
 */
export interface BackupConfig {
  autoBackup: boolean;
  frequency: 'daily' | 'weekly' | 'monthly';
  retentionDays: number;
  includeCompleted: boolean;
  encryptBackup: boolean;
}
