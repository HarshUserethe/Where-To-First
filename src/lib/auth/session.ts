import 'server-only';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { AppError } from '@/lib/errors/app-error';
import type { SessionUser } from '@/types/auth';

export async function getSession() {
  return auth();
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await auth();

  if (!session?.user?.id || !session.user.email) {
    return null;
  }

  return {
    id: session.user.id,
    name: session.user.name ?? '',
    email: session.user.email,
  };
}

export async function requireAuth(): Promise<SessionUser> {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  return user;
}

export async function requireApiAuth(): Promise<SessionUser> {
  const user = await getCurrentUser();

  if (!user) {
    throw new AppError('UNAUTHORIZED', 'Authentication required.', {
      statusCode: 401,
    });
  }

  return user;
}
