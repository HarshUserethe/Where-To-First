import { handleRouteError } from '@/lib/api/handle-route-error';
import { successResponse } from '@/lib/api/response';
import { requireApiAuth } from '@/lib/auth/session';
import { ValidationError } from '@/lib/errors/app-error';
import { parseOrThrow } from '@/lib/validations/common';
import { createTripSchema } from '@/features/trips/validations/trip';
import { createTrip, listTrips } from '@/services/trip.service';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await requireApiAuth();
    const trips = await listTrips(user.id);

    return successResponse({ trips });
  } catch (error) {
    return handleRouteError(error, 'GET /api/trips');
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireApiAuth();

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      throw new ValidationError('Invalid JSON body.');
    }

    const input = parseOrThrow(createTripSchema, body);
    const trip = await createTrip(user.id, input);

    return successResponse({ trip }, 201);
  } catch (error) {
    return handleRouteError(error, 'POST /api/trips');
  }
}
