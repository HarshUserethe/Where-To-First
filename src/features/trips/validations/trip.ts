import { z } from 'zod';
import { TRIP_STATUSES } from '@/types/trip';

function isValidDateOnly(value: string): boolean {
  const date = new Date(`${value}T00:00:00.000Z`);

  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const dateOnlyField = z
  .union([
    z.literal(''),
    z
      .string()
      .trim()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Enter a valid date.')
      .refine(isValidDateOnly, 'Enter a valid date.'),
  ])
  .optional()
  .default('');

const tripFields = {
  name: z
    .string()
    .trim()
    .min(2, 'Trip name must be at least 2 characters.')
    .max(120, 'Trip name must be 120 characters or fewer.'),
  destination: z
    .string()
    .trim()
    .min(2, 'Destination must be at least 2 characters.')
    .max(200, 'Destination must be 200 characters or fewer.'),
  description: z
    .string()
    .trim()
    .max(2000, 'Description must be 2000 characters or fewer.')
    .optional()
    .default(''),
  startDate: dateOnlyField,
  endDate: dateOnlyField,
};

function validateDateRange(
  data: { startDate: string; endDate: string },
  context: z.RefinementCtx
): void {
  if (data.startDate && data.endDate && data.endDate < data.startDate) {
    context.addIssue({
      code: 'custom',
      message: 'End date must be on or after start date.',
      path: ['endDate'],
    });
  }
}

export const createTripSchema = z
  .object({
    ...tripFields,
    status: z.enum(TRIP_STATUSES).default('upcoming'),
  })
  .superRefine(validateDateRange);

export const updateTripSchema = z
  .object({
    ...tripFields,
    status: z.enum(TRIP_STATUSES),
  })
  .superRefine(validateDateRange);

export type CreateTripInput = z.infer<typeof createTripSchema>;
export type UpdateTripInput = z.infer<typeof updateTripSchema>;
export type TripFormInput = z.input<typeof updateTripSchema>;
