import jwt from 'jsonwebtoken';
import { ENV } from '../config/env';
import { Role } from '@prisma/client';

export interface JwtPayload {
  userId: number;
  role: Role;
}

export const createAccessToken = (payload: JwtPayload) =>
  jwt.sign(payload, ENV.jwtSecret, { expiresIn: '15m' });

export const createRefreshToken = (payload: JwtPayload) =>
  jwt.sign(payload, ENV.refreshSecret, { expiresIn: '7d' });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, ENV.jwtSecret) as JwtPayload;

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, ENV.refreshSecret) as JwtPayload;
