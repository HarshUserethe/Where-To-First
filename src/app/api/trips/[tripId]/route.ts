import { handleRouteError } from '@/lib/api/handle-route-error';
import { successResponse } from '@/lib/api/response';
import { requireApiAuth } from '@/lib/auth/session';
import { AppError, ValidationError } from '@/lib/errors/app-error';
import { objectIdSchema, parseOrThrow } from '@/lib/validations/common';
import { updateTripSchema } from '@/features/trips/validations/trip';
import { deleteTrip, getTripById, updateTrip } from '@/services/trip.service';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RouteContext = {
  params: Promise<{ tripId: string }>;
};

function notFoundError(): AppError {
  return new AppError('TRIP_NOT_FOUND', 'Trip not found.', { statusCode: 404 });
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireApiAuth();
    const { tripId } = await context.params;
    const id = parseOrThrow(objectIdSchema, tripId);
    const trip = await getTripById(user.id, id);

    if (!trip) {
      throw notFoundError();
    }

    return successResponse({ trip });
  } catch (error) {
    return handleRouteError(error, 'GET /api/trips/[tripId]');
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireApiAuth();
    const { tripId } = await context.params;
    const id = parseOrThrow(objectIdSchema, tripId);

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      throw new ValidationError('Invalid JSON body.');
    }

    const input = parseOrThrow(updateTripSchema, body);
    const trip = await updateTrip(user.id, id, input);

    if (!trip) {
      throw notFoundError();
    }

    return successResponse({ trip });
  } catch (error) {
    return handleRouteError(error, 'PATCH /api/trips/[tripId]');
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireApiAuth();
    const { tripId } = await context.params;
    const id = parseOrThrow(objectIdSchema, tripId);
    const trip = await deleteTrip(user.id, id);

    if (!trip) {
      throw notFoundError();
    }

    return successResponse({ trip });
  } catch (error) {
    return handleRouteError(error, 'DELETE /api/trips/[tripId]');
  }
}
