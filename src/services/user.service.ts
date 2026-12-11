import 'server-only';
import { connectDB } from '@/lib/db/mongoose';
import { AppError } from '@/lib/errors/app-error';
import { hashPassword, verifyPassword } from '@/lib/auth/password';
import { User, type UserDocument } from '@/models/User';
import type { RegisteredUser, SessionUser } from '@/types/auth';

const DUPLICATE_KEY_ERROR_CODE = 11000;

type CreateUserInput = {
  name: string;
  email: string;
  password: string;
};

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: unknown }).code === DUPLICATE_KEY_ERROR_CODE
  );
}

function toRegisteredUser(user: UserDocument): RegisteredUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
  };
}

export async function createUser({
  name,
  email,
  password,
}: CreateUserInput): Promise<RegisteredUser> {
  await connectDB();

  const normalizedEmail = normalizeEmail(email);
  const existingUser = await User.exists({ email: normalizedEmail });

  if (existingUser) {
    throw new AppError('EMAIL_IN_USE', 'An account with this email already exists.', {
      statusCode: 409,
    });
  }

  const passwordHash = await hashPassword(password);

  try {
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
    });

    return toRegisteredUser(user);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AppError('EMAIL_IN_USE', 'An account with this email already exists.', {
        statusCode: 409,
      });
    }

    throw error;
  }
}

export async function authenticateUser({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<SessionUser | null> {
  await connectDB();

  const user = await User.findOne({ email: normalizeEmail(email) }).select('+passwordHash');

  if (!user) {
    await verifyPassword(password, null);
    return null;
  }

  const isValidPassword = await verifyPassword(password, user.passwordHash);

  if (!isValidPassword) {
    return null;
  }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  };
}
