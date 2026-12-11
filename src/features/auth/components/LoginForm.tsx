'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signIn } from 'next-auth/react';
import { Eye, EyeOff, LoaderCircle, LogIn } from 'lucide-react';
import { loginSchema, type LoginInput } from '@/features/auth/validations/auth';

type LoginFormProps = {
  callbackUrl: string;
};

export default function LoginForm({ callbackUrl }: LoginFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: LoginInput) {
    setFormError(null);

    try {
      const result = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
        redirectTo: callbackUrl,
      });

      if (!result || result.error) {
        setFormError(
          result?.code === 'rate_limited'
            ? 'Too many login attempts. Please try again later.'
            : 'Invalid email or password.'
        );
        return;
      }

      router.replace(callbackUrl);
      router.refresh();
    } catch {
      setFormError('Unable to sign in right now. Please try again.');
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {formError ? (
        <div className="auth-form-error" role="alert">
          {formError}
        </div>
      ) : null}

      <div className="auth-field">
        <label className="auth-label" htmlFor="login-email">
          Email
        </label>
        <input
          className="auth-input"
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'login-email-error' : undefined}
          {...register('email')}
        />
        {errors.email ? (
          <p className="auth-error" id="login-email-error">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="auth-field">
        <label className="auth-label" htmlFor="login-password">
          Password
        </label>
        <div className="auth-password-wrap">
          <input
            className="auth-input"
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={errors.password ? 'login-password-error' : undefined}
            {...register('password')}
          />
          <button
            className="auth-password-toggle"
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password ? (
          <p className="auth-error" id="login-password-error">
            {errors.password.message}
          </p>
        ) : null}
      </div>

      <button className="auth-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <LoaderCircle className="auth-spinner" size={18} />
        ) : (
          <LogIn size={18} />
        )}
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </button>

      <p className="auth-alt">
        New here?{' '}
        <Link
          className="auth-link"
          href={`/register?callbackUrl=${encodeURIComponent(callbackUrl)}`}
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
