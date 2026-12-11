import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import LoginForm from '@/features/auth/components/LoginForm';
import { sanitizeCallbackUrl } from '@/lib/auth/redirect';

export const metadata: Metadata = {
  title: 'Sign in | Where To First',
};

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const callbackUrl = sanitizeCallbackUrl(
    typeof params.callbackUrl === 'string' ? params.callbackUrl : undefined
  );
  const session = await auth();

  if (session?.user) {
    redirect(callbackUrl);
  }

  return (
    <>
      <div className="auth-card-header">
        <h1>Welcome back</h1>
        <p>Sign in to continue to your location dashboard.</p>
      </div>

      {params.registered === '1' ? (
        <p className="auth-notice" role="status">
          Account created. Sign in to continue.
        </p>
      ) : null}

      <LoginForm callbackUrl={callbackUrl} />

      <p className="auth-alt">
        <Link className="auth-link" href="/">
          Back to Where To First
        </Link>
      </p>
    </>
  );
}
