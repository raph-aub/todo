import { Category } from 'src/entities/Category';
import { DailyStats } from 'src/entities/DailyStats';
import { SyncLog } from 'src/entities/SyncLog';
import { Task } from 'src/entities/Task';
import { User } from 'src/entities/User';
import { DataSource } from 'typeorm';

// Database configuration from environment variables
export const databaseConfig = {
  type: 'mssql' as const,
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '1433'),
  username: process.env.DB_USERNAME || 'sa',
  password: process.env.DB_PASSWORD || 'YourStrong!Passw0rd',
  database: process.env.DB_NAME || 'TodoApp',
  synchronize: process.env.NODE_ENV === 'development', // Only in development
  logging: process.env.NODE_ENV === 'development',
  entities: [User, Category, Task, DailyStats, SyncLog],
  migrations: ['src/migrations/*.ts'],
  subscribers: ['src/subscribers/*.ts'],
  cli: {
    entitiesDir: 'src/entities',
    migrationsDir: 'src/migrations',
    subscribersDir: 'src/subscribers',
  },
  pool: {
    max: parseInt(process.env.DB_MAX_CONNECTIONS || '20'),
    min: parseInt(process.env.DB_MIN_CONNECTIONS || '5'),
    idleTimeoutMillis: 30000,
    createTimeoutMillis: 30000,
    acquireTimeoutMillis: 30000,
  },
  connectionTimeout: 30000,
  requestTimeout: 30000,
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    enableArithAbort: true,
    trustServerCertificate: process.env.NODE_ENV === 'development',
  },
  extra: {
    validateParameters: false,
  },
};

// Create the data source
export const AppDataSource = new DataSource(databaseConfig);

/**
 * Initialize database connection
 */
export const initializeDatabase = async (): Promise<void> => {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      console.log('Database connection established successfully');

      // Run migrations in production
      if (process.env.NODE_ENV === 'production') {
        await AppDataSource.runMigrations();
        console.log('Database migrations completed');
      }
    }
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

/**
 * Close database connection
 */
export const closeDatabase = async (): Promise<void> => {
  try {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
      console.log('Database connection closed');
    }
  } catch (error) {
    console.error('Error closing database connection:', error);
    throw error;
  }
};

/**
 * Get database connection status
 */
export const isDatabaseConnected = (): boolean => {
  return AppDataSource.isInitialized;
};

/**
 * Health check for database connection
 */
export const checkDatabaseHealth = async (): Promise<boolean> => {
  try {
    if (!AppDataSource.isInitialized) {
      return false;
    }

    // Simple query to test connection
    await AppDataSource.query('SELECT 1 as test');
    return true;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
};
