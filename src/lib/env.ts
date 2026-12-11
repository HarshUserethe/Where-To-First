import 'server-only';
import { z } from 'zod';

function emptyToUndefined(value: unknown): unknown {
  return typeof value === 'string' && value.trim() === '' ? undefined : value;
}

function isValidUrl(value: string): boolean {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

const authSecretSchema = z
  .string()
  .trim()
  .min(32, 'AUTH_SECRET must be at least 32 characters.');

const authUrlSchema = z.preprocess(
  emptyToUndefined,
  z
    .string()
    .trim()
    .refine(isValidUrl, 'AUTH_URL must be a valid URL.')
    .optional()
);

const serverEnvSchema = z.object({
  MONGODB_URI: z
    .string()
    .trim()
    .min(1, 'MONGODB_URI is required.')
    .refine(
      (value) => value.startsWith('mongodb://') || value.startsWith('mongodb+srv://'),
      'MONGODB_URI must start with "mongodb://" or "mongodb+srv://".'
    ),
  AUTH_SECRET: authSecretSchema,
  AUTH_URL: authUrlSchema,
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cachedEnv: ServerEnv | null = null;

export function getServerEnv(): ServerEnv {
  if (cachedEnv) {
    return cachedEnv;
  }

  const result = serverEnvSchema.safeParse({
    MONGODB_URI: process.env.MONGODB_URI,
    AUTH_SECRET: process.env.AUTH_SECRET,
    AUTH_URL: process.env.AUTH_URL ?? process.env.NEXTAUTH_URL,
  });

  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');

    throw new Error(`Invalid server environment configuration: ${issues}`);
  }

  cachedEnv = result.data;
  return cachedEnv;
}
