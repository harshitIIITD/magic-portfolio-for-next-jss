/**
 * Authentication Utilities
 *
 * Provides functions for user authentication, password hashing,
 * and JWT token generation/verification for the admin CMS.
 */

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-for-development-only';
const SALT_ROUNDS = 10;

/**
 * User payload stored in JWT tokens
 */
export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
}

/**
 * Hash a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Verify a password against a hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Generate a JWT token for a user
 */
export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d', // Token expires in 7 days
  });
}

/**
 * Verify a JWT token and return its payload
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
    return decoded;
  } catch (error) {
    return null;
  }
}

/**
 * Extract JWT token from request cookies
 */
export function getTokenFromRequest(request: NextRequest): string | null {
  const token = request.cookies.get('auth-token')?.value;
  return token || null;
}

/**
 * Middleware to verify authentication
 * Returns the user payload if authenticated, null otherwise
 */
export async function authMiddleware(request: NextRequest): Promise<JWTPayload | null> {
  const token = getTokenFromRequest(request);

  if (!token) {
    return null;
  }

  const payload = verifyToken(token);
  return payload;
}

/**
 * Check if user is authenticated (for API routes)
 */
export function requireAuth(request: NextRequest): {
  authenticated: boolean;
  user: JWTPayload | null;
  error?: string;
} {
  const token = getTokenFromRequest(request);

  if (!token) {
    return {
      authenticated: false,
      user: null,
      error: 'No authentication token provided',
    };
  }

  const user = verifyToken(token);

  if (!user) {
    return {
      authenticated: false,
      user: null,
      error: 'Invalid or expired token',
    };
  }

  return {
    authenticated: true,
    user,
  };
}
