'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signIn } from 'next-auth/react';
import { Eye, EyeOff, LoaderCircle, UserPlus } from 'lucide-react';
import {
  registerSchema,
  type RegisterInput,
} from '@/features/auth/validations/auth';
import type { ApiResponse } from '@/types/api';
import type { RegisteredUser } from '@/types/auth';

type RegisterFormProps = {
  callbackUrl: string;
};

type RegisterResponse = ApiResponse<{ user: RegisteredUser }>;

export default function RegisterForm({ callbackUrl }: RegisterFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function onSubmit(values: RegisterInput) {
    setFormError(null);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
          confirmPassword: values.confirmPassword,
        }),
      });

      const payload = (await response.json()) as RegisterResponse;

      if (!response.ok || !payload.ok) {
        setFormError(
          payload.ok ? 'Unable to create your account.' : payload.error.message
        );
        return;
      }

      const signInResult = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
        redirectTo: callbackUrl,
      });

      if (!signInResult || signInResult.error) {
        router.replace(
          `/login?registered=1&callbackUrl=${encodeURIComponent(callbackUrl)}`
        );
        return;
      }

      router.replace(callbackUrl);
      router.refresh();
    } catch {
      setFormError('Unable to create your account right now. Please try again.');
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
        <label className="auth-label" htmlFor="register-name">
          Name
        </label>
        <input
          className="auth-input"
          id="register-name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'register-name-error' : undefined}
          {...register('name')}
        />
        {errors.name ? (
          <p className="auth-error" id="register-name-error">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="auth-field">
        <label className="auth-label" htmlFor="register-email">
          Email
        </label>
        <input
          className="auth-input"
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'register-email-error' : undefined}
          {...register('email')}
        />
        {errors.email ? (
          <p className="auth-error" id="register-email-error">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="auth-field">
        <label className="auth-label" htmlFor="register-password">
          Password
        </label>
        <div className="auth-password-wrap">
          <input
            className="auth-input"
            id="register-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={errors.password ? 'register-password-error' : undefined}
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
          <p className="auth-error" id="register-password-error">
            {errors.password.message}
          </p>
        ) : null}
      </div>

      <div className="auth-field">
        <label className="auth-label" htmlFor="register-confirm-password">
          Confirm password
        </label>
        <div className="auth-password-wrap">
          <input
            className="auth-input"
            id="register-confirm-password"
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Repeat your password"
            aria-invalid={errors.confirmPassword ? 'true' : 'false'}
            aria-describedby={
              errors.confirmPassword ? 'register-confirm-password-error' : undefined
            }
            {...register('confirmPassword')}
          />
          <button
            className="auth-password-toggle"
            type="button"
            onClick={() => setShowConfirmPassword((value) => !value)}
            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.confirmPassword ? (
          <p className="auth-error" id="register-confirm-password-error">
            {errors.confirmPassword.message}
          </p>
        ) : null}
      </div>

      <button className="auth-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <LoaderCircle className="auth-spinner" size={18} />
        ) : (
          <UserPlus size={18} />
        )}
        {isSubmitting ? 'Creating account...' : 'Create account'}
      </button>

      <p className="auth-alt">
        Already have an account?{' '}
        <Link
          className="auth-link"
          href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
