import { ApiError, ApiErrorType, TokenPayload } from '@todo/common';
import { NextFunction, Request, Response } from 'express';
import jwt, { SignOptions } from 'jsonwebtoken';

// Extend Express Request type to include user and device info
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        deviceId: string;
      };
    }
  }
}

/**
 * JWT authentication middleware for device-based authentication
 */
export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  try {
    // Skip auth for certain routes
    const publicRoutes = ['/health', '/api/auth/register', '/api/auth/login'];
    if (publicRoutes.includes(req.path)) {
      return next();
    }

    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      const error: ApiError = {
        type: 'UNAUTHORIZED',
        message: 'Access token is required',
      };
      res.status(401).json({
        success: false,
        error: error.message,
        type: error.type,
      });
      return;
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not configured');
    }

    // Verify token
    const decoded = jwt.verify(token, jwtSecret) as TokenPayload;

    // Validate token payload
    if (!decoded.userId || !decoded.deviceId) {
      const error: ApiError = {
        type: 'UNAUTHORIZED',
        message: 'Invalid token payload',
      };
      res.status(401).json({
        success: false,
        error: error.message,
        type: error.type,
      });
      return;
    }

    // Check token expiration (JWT library handles this, but we can add custom logic)
    const now = Math.floor(Date.now() / 1000);
    if (decoded.exp && decoded.exp < now) {
      const error: ApiError = {
        type: 'UNAUTHORIZED',
        message: 'Token has expired',
      };
      res.status(401).json({
        success: false,
        error: error.message,
        type: error.type,
      });
      return;
    }

    // Attach user info to request
    req.user = {
      userId: decoded.userId,
      deviceId: decoded.deviceId,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      const apiError: ApiError = {
        type: 'UNAUTHORIZED',
        message: 'Invalid access token',
      };
      res.status(401).json({
        success: false,
        error: apiError.message,
        type: apiError.type,
      });
      return;
    }

    if (error instanceof jwt.TokenExpiredError) {
      const apiError: ApiError = {
        type: 'UNAUTHORIZED',
        message: 'Access token has expired',
      };
      res.status(401).json({
        success: false,
        error: apiError.message,
        type: apiError.type,
      });
      return;
    }

    // Log unexpected errors
    console.error('Auth middleware error:', error);

    const apiError: ApiError = {
      type: 'INTERNAL_ERROR',
      message: 'Authentication failed',
    };
    res.status(500).json({
      success: false,
      error: apiError.message,
      type: apiError.type,
    });
  }
};

/**
 * Generate JWT token for user and device
 */
export const generateToken = (userId: string, deviceId: string): string => {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    throw new Error('JWT_SECRET is not configured');
  }

  const payload: Omit<TokenPayload, 'exp' | 'iat'> = {
    userId,
    deviceId,
  };

  const options: SignOptions = {
    expiresIn: '30d',
    issuer: 'todo-app',
    audience: deviceId,
  };

  return jwt.sign(payload, jwtSecret, options);
};

/**
 * Verify and decode token without middleware (useful for testing)
 */
export const verifyToken = (token: string): TokenPayload | null => {
  try {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not configured');
    }

    return jwt.verify(token, jwtSecret) as TokenPayload;
  } catch (error) {
    return null;
  }
};

/**
 * Extract device ID from request headers
 */
export const getDeviceId = (req: Request): string | null => {
  return (req.headers['x-device-id'] as string) || null;
};

/**
 * Middleware to validate device ID header
 */
export const requireDeviceId = (req: Request, res: Response, next: NextFunction): void => {
  const deviceId = getDeviceId(req);

  if (!deviceId) {
    const error: ApiError = {
      type: 'VALIDATION_ERROR' as ApiErrorType,
      message: 'X-Device-ID header is required',
      field: 'deviceId',
    };
    res.status(400).json({
      success: false,
      error: error.message,
      type: error.type,
    });
    return;
  }

  // Validate UUID format (basic check)
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(deviceId)) {
    const error: ApiError = {
      type: 'VALIDATION_ERROR',
      message: 'Invalid device ID format',
      field: 'deviceId',
    };
    res.status(400).json({
      success: false,
      error: error.message,
      type: error.type,
    });
    return;
  }

  next();
};
