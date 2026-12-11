import { z } from 'zod';
import { ValidationError } from '@/lib/errors/app-error';

export const objectIdSchema = z
  .string()
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ObjectId.');

export function parseOrThrow<T>(schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);

  if (!result.success) {
    throw new ValidationError('Invalid request data.', result.error.issues);
  }

  return result.data;
}
