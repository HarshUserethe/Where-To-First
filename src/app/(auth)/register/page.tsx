import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import RegisterForm from '@/features/auth/components/RegisterForm';
import { sanitizeCallbackUrl } from '@/lib/auth/redirect';

export const metadata: Metadata = {
  title: 'Create account | Where To First',
};

type RegisterPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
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
        <h1>Create your account</h1>
        <p>Start saving and managing your places in one place.</p>
      </div>

      <RegisterForm callbackUrl={callbackUrl} />
    </>
  );
}
