import { prisma } from '../config/database.js';
import bcrypt from 'bcrypt';
import type { CreateUserInput, User } from '../types/index.js';

const SALT_ROUNDS = 10;

/**
 * Criar novo usuário (registro via OAuth)
 */
export async function createUser(input: CreateUserInput): Promise<User> {
  const { email, password } = input;

  // Verificar se email já existe
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error('Email already registered');
  }

  // Hash da senha
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  // Gerar oauthSub único (será o userId)
  const oauthSub = `user_${Date.now()}_${Math.random().toString(36).substring(7)}`;

  // Criar usuário
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      oauthSub,
    },
  });

  return user;
}

/**
 * Buscar usuário por email
 */
export async function findUserByEmail(email: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { email },
  });
}

/**
 * Buscar usuário por OAuth subject (JWT sub)
 */
export async function findUserByOAuthSub(oauthSub: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { oauthSub },
  });
}

/**
 * Buscar usuário por ID
 */
export async function findUserById(id: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { id },
  });
}

/**
 * Validar senha do usuário
 */
export async function validateUserPassword(
  user: User,
  password: string
): Promise<boolean> {
  return bcrypt.compare(password, user.passwordHash);
}

