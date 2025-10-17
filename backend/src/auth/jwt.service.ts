import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import type { JWTPayload } from '../types/index.js';

/**
 * Gerar JWT (access token)
 */
export function generateAccessToken(userId: string, scopes: string[] = []): string {
  const payload: JWTPayload = {
    sub: userId,
    azp: 'chatgpt',
    scope: scopes.join(' '),
    permissions: scopes,
  };

  return jwt.sign(payload, config.jwtSecret, {
    algorithm: 'HS256', // Simplificado para Camada 1 (Camada 2+ usará RS256)
    expiresIn: '24h', // Token longo para Camada 1
    issuer: config.oauthServerUrl,
  });
}

/**
 * Validar e decodificar JWT
 */
export function verifyAccessToken(token: string): JWTPayload {
  try {
    const decoded = jwt.verify(token, config.jwtSecret, {
      algorithms: ['HS256'],
      issuer: config.oauthServerUrl,
    }) as JWTPayload;

    return decoded;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error('Token expired');
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new Error('Invalid token');
    }
    throw error;
  }
}

/**
 * Gerar refresh token (simplificado para Camada 1)
 */
export function generateRefreshToken(userId: string): string {
  return jwt.sign(
    { sub: userId, type: 'refresh' },
    config.jwtSecret,
    {
      algorithm: 'HS256',
      expiresIn: '7d',
      issuer: config.oauthServerUrl,
    }
  );
}

/**
 * Validar refresh token
 */
export function verifyRefreshToken(token: string): { userId: string } {
  try {
    const decoded = jwt.verify(token, config.jwtSecret, {
      algorithms: ['HS256'],
      issuer: config.oauthServerUrl,
    }) as any;

    if (decoded.type !== 'refresh') {
      throw new Error('Invalid token type');
    }

    return { userId: decoded.sub };
  } catch (error) {
    throw new Error('Invalid refresh token');
  }
}

