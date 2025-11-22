import { v4 as uuidv4 } from 'uuid';
import { VALIDATION_PATTERNS } from '../constants';

/**
 * Generate a new UUID v4
 */
export const generateUuid = (): string => {
  return uuidv4();
};

/**
 * Validate UUID format
 */
export const isValidUuid = (uuid: string): boolean => {
  return VALIDATION_PATTERNS.UUID.test(uuid);
};

/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  return VALIDATION_PATTERNS.EMAIL.test(email);
};

/**
 * Validate hex color format
 */
export const isValidHexColor = (color: string): boolean => {
  return VALIDATION_PATTERNS.HEX_COLOR.test(color);
};

/**
 * Validate emoji format (single emoji)
 */
export const isValidEmoji = (emoji: string): boolean => {
  return VALIDATION_PATTERNS.EMOJI.test(emoji);
};

/**
 * Sanitize string input by trimming and limiting length
 */
export const sanitizeString = (input: string, maxLength?: number): string => {
  let sanitized = input.trim();
  if (maxLength && sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength);
  }
  return sanitized;
};

/**
 * Format duration in minutes to human-readable string
 */
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
};

/**
 * Calculate energy level display
 */
export const getEnergyLevelText = (level: number): string => {
  const levels = ['', 'Low', 'Light', 'Medium', 'High', 'Peak'];
  return levels[level] || 'Unknown';
};

/**
 * Get energy level emoji
 */
export const getEnergyLevelEmoji = (level: number): string => {
  const emojis = ['', '🔋', '🔋', '⚡', '⚡⚡', '🔥'];
  return emojis[level] || '❓';
};

/**
 * Format date to ISO string without timezone
 */
export const formatDateForApi = (date: Date): string => {
  return date.toISOString();
};

/**
 * Parse date from API response
 */
export const parseDateFromApi = (dateString: string): Date => {
  return new Date(dateString);
};

/**
 * Check if date is today
 */
export const isToday = (date: Date): boolean => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Check if date is in the past
 */
export const isPast = (date: Date): boolean => {
  return date < new Date();
};

/**
 * Calculate completion percentage
 */
export const calculateCompletionPercentage = (completed: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

/**
 * Deep clone an object
 */
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Debounce function execution
 */
export const debounce = <T extends (...args: any[]) => any>(func: T, wait: number): T => {
  let timeout: NodeJS.Timeout;
  return ((...args: any[]) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(null, args), wait);
  }) as T;
};

/**
 * Throttle function execution
 */
export const throttle = <T extends (...args: any[]) => any>(func: T, limit: number): T => {
  let inThrottle: boolean;
  return ((...args: any[]) => {
    if (!inThrottle) {
      func.apply(null, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  }) as T;
};

/**
 * Create a delay/sleep function
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};
