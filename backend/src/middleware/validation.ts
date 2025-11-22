import { NextFunction, Request, Response } from 'express';
import { body, param, query, ValidationChain, validationResult } from 'express-validator';
import { ZodSchema } from 'zod';

/**
 * Middleware to handle validation errors from express-validator
 */
export const handleValidationErrors = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const validationErrors = errors.array().map(error => ({
      field: 'param' in error ? error.param : 'unknown',
      message: 'msg' in error ? error.msg : 'Invalid value',
      value: 'value' in error ? error.value : undefined,
      location: 'location' in error ? error.location : undefined,
    }));

    res.status(400).json({
      success: false,
      error: 'Validation failed',
      type: 'VALIDATION_ERROR',
      details: { validationErrors },
    });
    return;
  }
  next();
};

/**
 * Create validation middleware using Zod schema
 */
export const validateBody = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      next(error); // Let error handler deal with ZodError
    }
  };
};

/**
 * Create validation middleware for query parameters
 */
export const validateQuery = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      req.query = schema.parse(req.query);
      next();
    } catch (error) {
      next(error);
    }
  };
};

/**
 * Create validation middleware for URL parameters
 */
export const validateParams = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      req.params = schema.parse(req.params);
      next();
    } catch (error) {
      next(error);
    }
  };
};

// Common validation chains for reuse
export const commonValidations = {
  // UUID validation
  uuidParam: (paramName: string): ValidationChain =>
    param(paramName).isUUID(4).withMessage(`${paramName} must be a valid UUID`),

  uuidBody: (fieldName: string): ValidationChain =>
    body(fieldName).isUUID(4).withMessage(`${fieldName} must be a valid UUID`),

  // Email validation
  email: (): ValidationChain =>
    body('email').optional().isEmail().normalizeEmail().withMessage('Invalid email format'),

  // String length validation
  stringLength: (fieldName: string, min = 1, max = 255): ValidationChain =>
    body(fieldName)
      .isString()
      .trim()
      .isLength({ min, max })
      .withMessage(`${fieldName} must be between ${min} and ${max} characters`),

  // Optional string length validation
  optionalStringLength: (fieldName: string, min = 1, max = 255): ValidationChain =>
    body(fieldName)
      .optional()
      .isString()
      .trim()
      .isLength({ min, max })
      .withMessage(`${fieldName} must be between ${min} and ${max} characters`),

  // Integer validation
  integer: (fieldName: string, min?: number, max?: number): ValidationChain => {
    let validation = body(fieldName).isInt({ min, max }).toInt();

    if (min !== undefined || max !== undefined) {
      const rangeMsg =
        min !== undefined && max !== undefined
          ? `between ${min} and ${max}`
          : min !== undefined
          ? `at least ${min}`
          : `at most ${max}`;
      validation = validation.withMessage(`${fieldName} must be an integer ${rangeMsg}`);
    } else {
      validation = validation.withMessage(`${fieldName} must be an integer`);
    }

    return validation;
  },

  // Optional integer validation
  optionalInteger: (fieldName: string, min?: number, max?: number): ValidationChain => {
    let validation = body(fieldName).optional().isInt({ min, max }).toInt();

    if (min !== undefined || max !== undefined) {
      const rangeMsg =
        min !== undefined && max !== undefined
          ? `between ${min} and ${max}`
          : min !== undefined
          ? `at least ${min}`
          : `at most ${max}`;
      validation = validation.withMessage(`${fieldName} must be an integer ${rangeMsg}`);
    } else {
      validation = validation.withMessage(`${fieldName} must be an integer`);
    }

    return validation;
  },

  // Boolean validation
  boolean: (fieldName: string): ValidationChain =>
    body(fieldName).isBoolean().toBoolean().withMessage(`${fieldName} must be a boolean`),

  // Optional boolean validation
  optionalBoolean: (fieldName: string): ValidationChain =>
    body(fieldName)
      .optional()
      .isBoolean()
      .toBoolean()
      .withMessage(`${fieldName} must be a boolean`),

  // Date validation
  date: (fieldName: string): ValidationChain =>
    body(fieldName).isISO8601().toDate().withMessage(`${fieldName} must be a valid date`),

  // Optional date validation
  optionalDate: (fieldName: string): ValidationChain =>
    body(fieldName)
      .optional()
      .isISO8601()
      .toDate()
      .withMessage(`${fieldName} must be a valid date`),

  // Enum validation
  enum: (fieldName: string, allowedValues: string[]): ValidationChain =>
    body(fieldName)
      .isIn(allowedValues)
      .withMessage(`${fieldName} must be one of: ${allowedValues.join(', ')}`),

  // Optional enum validation
  optionalEnum: (fieldName: string, allowedValues: string[]): ValidationChain =>
    body(fieldName)
      .optional()
      .isIn(allowedValues)
      .withMessage(`${fieldName} must be one of: ${allowedValues.join(', ')}`),

  // Array validation
  array: (fieldName: string, minLength = 0, maxLength = 100): ValidationChain =>
    body(fieldName)
      .isArray({ min: minLength, max: maxLength })
      .withMessage(`${fieldName} must be an array with ${minLength}-${maxLength} items`),

  // Optional array validation
  optionalArray: (fieldName: string, minLength = 0, maxLength = 100): ValidationChain =>
    body(fieldName)
      .optional()
      .isArray({ min: minLength, max: maxLength })
      .withMessage(`${fieldName} must be an array with ${minLength}-${maxLength} items`),

  // Hex color validation
  hexColor: (fieldName: string): ValidationChain =>
    body(fieldName)
      .matches(/^#[0-9A-F]{6}$/i)
      .withMessage(`${fieldName} must be a valid hex color (e.g., #FF0000)`),

  // Emoji validation (basic check for single character)
  emoji: (fieldName: string): ValidationChain =>
    body(fieldName)
      .isString()
      .isLength({ min: 1, max: 10 }) // Allow for multi-byte emoji
      .withMessage(`${fieldName} must be a valid emoji`),
};

// Pagination validation
export const validatePagination = [
  query('page').optional().isInt({ min: 1 }).toInt().withMessage('page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 1000 })
    .toInt()
    .withMessage('limit must be between 1 and 1000'),
  query('sortBy').optional().isString().trim().withMessage('sortBy must be a string'),
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('sortOrder must be either asc or desc'),
  handleValidationErrors,
];

// Search validation
export const validateSearch = [
  query('q')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Search query must be between 1 and 100 characters'),
  handleValidationErrors,
];

/**
 * Middleware to sanitize request data
 */
export const sanitizeInput = (req: Request, res: Response, next: NextFunction): void => {
  // Recursively sanitize string values
  const sanitizeObject = (obj: any): any => {
    if (typeof obj === 'string') {
      return obj.trim();
    }
    if (Array.isArray(obj)) {
      return obj.map(sanitizeObject);
    }
    if (typeof obj === 'object' && obj !== null) {
      const sanitized: any = {};
      for (const [key, value] of Object.entries(obj)) {
        sanitized[key] = sanitizeObject(value);
      }
      return sanitized;
    }
    return obj;
  };

  if (req.body) {
    req.body = sanitizeObject(req.body);
  }
  if (req.query) {
    req.query = sanitizeObject(req.query);
  }

  next();
};
