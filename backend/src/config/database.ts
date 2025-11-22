import { Category } from '../entities/Category';
import { DailyStats } from '../entities/DailyStats';
import { SyncLog } from '../entities/SyncLog';
import { Task } from '../entities/Task';
import { User } from '../entities/User';
import { DataSource } from 'typeorm';

// Database configuration from environment variables
export const databaseConfig = {
  type: 'mssql' as const,
  host: process.env.DB_HOST || 'g78df4fg.dyndns.org',
  port: parseInt(process.env.DB_PORT || '41812'),
  username: process.env.DB_USERNAME || 'todo-app',
  password: process.env.DB_PASSWORD || 'ZXJq&KSV$gxNjM%%Z6hq',
  database: process.env.DB_NAME || 'todo',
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
      console.log('Initializing database connection...');
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`NODE_ENV: ${process.env.NODE_ENV} - ${process.env.NODE_ENV === 'development'}`);
      console.log(
        `Database: ${databaseConfig.host}:${databaseConfig.port}/${databaseConfig.database}`,
      );
      console.log(`Synchronize: ${databaseConfig.synchronize}`);

      await AppDataSource.initialize();
      console.log('✅ Database connection established successfully');

      if (databaseConfig.synchronize) {
        console.log('✅ Database schema synchronized');
      }

      // Run migrations in production
      if (process.env.NODE_ENV === 'production') {
        await AppDataSource.runMigrations();
        console.log('✅ Database migrations completed');
      }
    }
  } catch (error) {
    console.error('❌ Error initializing database:', error);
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
