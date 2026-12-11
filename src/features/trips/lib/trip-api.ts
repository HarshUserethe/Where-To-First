import type { ApiResponse } from '@/types/api';
import type { TripDto } from '@/types/trip';
import type { UpdateTripInput } from '@/features/trips/validations/trip';

type TripPayload = {
  trip: TripDto;
};

async function request<T>(url: string, init: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  let payload: ApiResponse<T> | null = null;

  try {
    payload = (await response.json()) as ApiResponse<T>;
  } catch {
    payload = null;
  }

  if (!response.ok || !payload || !payload.ok) {
    const message =
      payload && !payload.ok
        ? payload.error.message
        : 'Unable to complete the request. Please try again.';

    throw new Error(message);
  }

  return payload.data;
}

export async function createTripRequest(input: UpdateTripInput): Promise<TripDto> {
  const data = await request<TripPayload>('/api/trips', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  return data.trip;
}

export async function updateTripRequest(
  tripId: string,
  input: UpdateTripInput
): Promise<TripDto> {
  const data = await request<TripPayload>(`/api/trips/${tripId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  return data.trip;
}

export async function deleteTripRequest(tripId: string): Promise<TripDto> {
  const data = await request<TripPayload>(`/api/trips/${tripId}`, {
    method: 'DELETE',
  });

  return data.trip;
}
