/**
 * Application constants
 */
export const APP_CONFIG = {
  NAME: 'Todo App',
  VERSION: '1.0.0',
  DESCRIPTION: 'Privacy-first todo application with offline capabilities',
  HOMEPAGE: 'https://github.com/raph-aub/todo',
} as const;

/**
 * API configuration constants
 */
export const API_CONFIG = {
  VERSION: 'v1',
  BASE_PATH: '/api',
  TIMEOUT: 30000, // 30 seconds
  RATE_LIMIT: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 1000,
  },
} as const;

/**
 * Database configuration constants
 */
export const DB_CONFIG = {
  MAX_CONNECTIONS: 20,
  CONNECTION_TIMEOUT: 30000,
  QUERY_TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
} as const;

/**
 * Pagination defaults
 */
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 50,
  MAX_LIMIT: 1000,
} as const;

/**
 * Task limits and defaults
 */
export const TASK_LIMITS = {
  MAX_TITLE_LENGTH: 200,
  MAX_DESCRIPTION_LENGTH: 1000,
  MAX_TAG_LENGTH: 30,
  MAX_TAGS_COUNT: 20,
  MAX_ESTIMATED_MINUTES: 1440, // 24 hours
  MIN_ESTIMATED_MINUTES: 1,
  DEFAULT_ENERGY_LEVEL: 3,
  MIN_ENERGY_LEVEL: 1,
  MAX_ENERGY_LEVEL: 5,
} as const;

/**
 * Category limits and defaults
 */
export const CATEGORY_LIMITS = {
  MAX_NAME_LENGTH: 50,
  MAX_CATEGORIES_PER_USER: 100,
  DEFAULT_COLOR: '#3B82F6',
  DEFAULT_EMOJI: '📋',
} as const;

/**
 * User settings defaults
 */
export const USER_DEFAULTS = {
  MAX_DAILY_HOURS: 8,
  MAX_DAILY_ENERGY: 20,
  THEME: 'light' as const,
  LANGUAGE: 'en',
  NOTIFICATIONS_ENABLED: true,
  SYNC_ENABLED: false,
} as const;

/**
 * Sync configuration
 */
export const SYNC_CONFIG = {
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
  BATCH_SIZE: 50,
  CONFLICT_RESOLUTION_TIMEOUT: 300000, // 5 minutes
  HEARTBEAT_INTERVAL: 30000, // 30 seconds
} as const;

/**
 * Validation patterns
 */
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  UUID: /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
  HEX_COLOR: /^#[0-9A-F]{6}$/i,
  EMOJI: /^\p{Emoji}$/u,
  USERNAME: /^[a-zA-Z0-9_-]{3,30}$/,
} as const;

/**
 * HTTP status codes used in the application
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;

/**
 * Cache configuration
 */
export const CACHE_CONFIG = {
  TTL: {
    USER_SESSION: 24 * 60 * 60, // 24 hours
    CATEGORY_LIST: 30 * 60, // 30 minutes
    TASK_LIST: 5 * 60, // 5 minutes
    ANALYTICS: 60 * 60, // 1 hour
  },
  KEYS: {
    USER_PROFILE: 'user:profile',
    CATEGORIES: 'categories',
    TASKS: 'tasks',
    ANALYTICS: 'analytics',
  },
} as const;

/**
 * Offline storage configuration
 */
export const OFFLINE_CONFIG = {
  DB_NAME: 'TodoAppOffline',
  DB_VERSION: 1,
  STORES: {
    TASKS: 'tasks',
    CATEGORIES: 'categories',
    SYNC_QUEUE: 'sync_queue',
    USER_SETTINGS: 'user_settings',
  },
  MAX_OFFLINE_DAYS: 30,
} as const;
