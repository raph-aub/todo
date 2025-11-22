import { ApiError, ApiErrorType } from '@todo/common';
import { NextFunction, Request, Response } from 'express';
import { ValidationError } from 'express-validator';
import { ZodError } from 'zod';

/**
 * Custom error class for application-specific errors
 */
export class AppError extends Error {
  public readonly type: ApiErrorType;
  public readonly statusCode: number;
  public readonly field?: string;
  public readonly details?: Record<string, any>;

  constructor(
    type: ApiErrorType,
    message: string,
    statusCode = 500,
    field?: string,
    details?: Record<string, any>,
  ) {
    super(message);
    this.name = 'AppError';
    this.type = type;
    this.statusCode = statusCode;
    this.field = field;
    this.details = details;

    // Maintain proper stack trace
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }
  }
}

/**
 * Global error handling middleware
 */
export const errorHandler = (
  error: Error | AppError | ZodError | ValidationError[],
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // Log error for debugging
  if (process.env.NODE_ENV !== 'test') {
    console.error('Error occurred:', {
      name: Array.isArray(error) ? 'ValidationError' : error.name,
      message: Array.isArray(error) ? 'Validation errors' : error.message,
      stack: Array.isArray(error) ? undefined : error.stack,
      url: req.url,
      method: req.method,
      timestamp: new Date().toISOString(),
    });
  }

  // Handle different types of errors
  if (error instanceof AppError) {
    handleAppError(error, res);
  } else if (error instanceof ZodError) {
    handleZodError(error, res);
  } else if (Array.isArray(error)) {
    handleValidationErrors(error, res);
  } else if (error.name === 'CastError') {
    handleCastError(error, res);
  } else if (error.name === 'ValidationError') {
    handleMongooseValidationError(error, res);
  } else if (error.name === 'MongoServerError' && (error as any).code === 11000) {
    handleDuplicateKeyError(error, res);
  } else if (error.name === 'JsonWebTokenError') {
    handleJWTError(res);
  } else if (error.name === 'TokenExpiredError') {
    handleTokenExpiredError(res);
  } else {
    handleGenericError(error, res);
  }
};

/**
 * Handle application-specific errors
 */
const handleAppError = (error: AppError, res: Response): void => {
  const apiError: ApiError = {
    type: error.type,
    message: error.message,
    field: error.field,
    details: error.details,
  };

  res.status(error.statusCode).json({
    success: false,
    error: apiError.message,
    type: apiError.type,
    field: apiError.field,
    details: apiError.details,
  });
};

/**
 * Handle Zod validation errors
 */
const handleZodError = (error: ZodError, res: Response): void => {
  const validationErrors = error.errors.map(err => ({
    field: err.path.join('.'),
    message: err.message,
    code: err.code,
  }));

  const apiError: ApiError = {
    type: 'VALIDATION_ERROR',
    message: 'Validation failed',
    details: { validationErrors },
  };

  res.status(400).json({
    success: false,
    error: apiError.message,
    type: apiError.type,
    details: apiError.details,
  });
};

/**
 * Handle express-validator errors
 */
const handleValidationErrors = (errors: any[], res: Response): void => {
  const validationErrors = errors.map(err => ({
    field: err.param || err.path,
    message: err.msg,
    value: err.value,
  }));

  const apiError: ApiError = {
    type: 'VALIDATION_ERROR',
    message: 'Validation failed',
    details: { validationErrors },
  };

  res.status(400).json({
    success: false,
    error: apiError.message,
    type: apiError.type,
    details: apiError.details,
  });
};

/**
 * Handle database cast errors (invalid ObjectId, etc.)
 */
const handleCastError = (error: any, res: Response): void => {
  const apiError: ApiError = {
    type: 'VALIDATION_ERROR',
    message: `Invalid ${error.path}: ${error.value}`,
    field: error.path,
  };

  res.status(400).json({
    success: false,
    error: apiError.message,
    type: apiError.type,
    field: apiError.field,
  });
};

/**
 * Handle Mongoose validation errors
 */
const handleMongooseValidationError = (error: any, res: Response): void => {
  const validationErrors = Object.values(error.errors).map((err: any) => ({
    field: err.path,
    message: err.message,
    value: err.value,
  }));

  const apiError: ApiError = {
    type: 'VALIDATION_ERROR',
    message: 'Validation failed',
    details: { validationErrors },
  };

  res.status(400).json({
    success: false,
    error: apiError.message,
    type: apiError.type,
    details: apiError.details,
  });
};

/**
 * Handle duplicate key errors (unique constraint violations)
 */
const handleDuplicateKeyError = (error: any, res: Response): void => {
  const field = Object.keys(error.keyValue)[0];
  const value = error.keyValue[field];

  const apiError: ApiError = {
    type: 'CONFLICT',
    message: `${field} '${value}' already exists`,
    field,
  };

  res.status(409).json({
    success: false,
    error: apiError.message,
    type: apiError.type,
    field: apiError.field,
  });
};

/**
 * Handle JWT errors
 */
const handleJWTError = (res: Response): void => {
  const apiError: ApiError = {
    type: 'UNAUTHORIZED',
    message: 'Invalid token. Please log in again',
  };

  res.status(401).json({
    success: false,
    error: apiError.message,
    type: apiError.type,
  });
};

/**
 * Handle token expired errors
 */
const handleTokenExpiredError = (res: Response): void => {
  const apiError: ApiError = {
    type: 'UNAUTHORIZED',
    message: 'Token expired. Please log in again',
  };

  res.status(401).json({
    success: false,
    error: apiError.message,
    type: apiError.type,
  });
};

/**
 * Handle generic/unknown errors
 */
const handleGenericError = (error: Error, res: Response): void => {
  const apiError: ApiError = {
    type: 'INTERNAL_ERROR',
    message: process.env.NODE_ENV === 'production' ? 'Something went wrong' : error.message,
    details: process.env.NODE_ENV === 'development' ? { stack: error.stack } : undefined,
  };

  res.status(500).json({
    success: false,
    error: apiError.message,
    type: apiError.type,
    details: apiError.details,
  });
};

/**
 * Helper function to create AppError instances
 */
export const createError = {
  badRequest: (message: string, field?: string): AppError =>
    new AppError('VALIDATION_ERROR', message, 400, field),

  unauthorized: (message = 'Unauthorized'): AppError => new AppError('UNAUTHORIZED', message, 401),

  forbidden: (message = 'Forbidden'): AppError => new AppError('FORBIDDEN', message, 403),

  notFound: (resource = 'Resource'): AppError =>
    new AppError('NOT_FOUND', `${resource} not found`, 404),

  conflict: (message: string, field?: string): AppError =>
    new AppError('CONFLICT', message, 409, field),

  unprocessable: (message: string, field?: string): AppError =>
    new AppError('VALIDATION_ERROR', message, 422, field),

  internal: (message = 'Internal server error'): AppError =>
    new AppError('INTERNAL_ERROR', message, 500),

  syncConflict: (message: string, details?: Record<string, any>): AppError =>
    new AppError('SYNC_CONFLICT', message, 409, undefined, details),
};
