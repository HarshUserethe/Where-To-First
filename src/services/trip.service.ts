import 'server-only';
import { connectDB } from '@/lib/db/mongoose';
import { Trip, type TripDocument } from '@/models/Trip';
import type { CreateTripInput, UpdateTripInput } from '@/features/trips/validations/trip';
import type { TripDto, TripStatus } from '@/types/trip';

const OBJECT_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

function isValidTripId(value: string): boolean {
  return OBJECT_ID_PATTERN.test(value);
}

function parseDateOnly(value: string): Date | null {
  return value ? new Date(`${value}T00:00:00.000Z`) : null;
}

function toTripDto(trip: TripDocument): TripDto {
  return {
    id: trip._id.toString(),
    name: trip.name,
    destination: trip.destination,
    description: trip.description ?? null,
    status: trip.status as TripStatus,
    startDate: trip.startDate ? trip.startDate.toISOString() : null,
    endDate: trip.endDate ? trip.endDate.toISOString() : null,
    createdAt: trip.createdAt.toISOString(),
    updatedAt: trip.updatedAt.toISOString(),
  };
}

function toTripFields(input: CreateTripInput | UpdateTripInput) {
  return {
    name: input.name,
    destination: input.destination,
    description: input.description || null,
    status: input.status,
    startDate: parseDateOnly(input.startDate),
    endDate: parseDateOnly(input.endDate),
  };
}

export async function listTrips(userId: string): Promise<TripDto[]> {
  await connectDB();

  const trips = await Trip.find({ userId }).sort({ createdAt: -1 });

  return trips.map(toTripDto);
}

export async function getTripById(
  userId: string,
  tripId: string
): Promise<TripDto | null> {
  if (!isValidTripId(tripId)) {
    return null;
  }

  await connectDB();

  const trip = await Trip.findOne({ _id: tripId, userId });

  return trip ? toTripDto(trip) : null;
}

export async function createTrip(
  userId: string,
  input: CreateTripInput
): Promise<TripDto> {
  await connectDB();

  const trip = await Trip.create({
    userId,
    ...toTripFields(input),
  });

  return toTripDto(trip);
}

export async function updateTrip(
  userId: string,
  tripId: string,
  input: UpdateTripInput
): Promise<TripDto | null> {
  if (!isValidTripId(tripId)) {
    return null;
  }

  await connectDB();

  const trip = await Trip.findOneAndUpdate(
    { _id: tripId, userId },
    { $set: toTripFields(input) },
    { new: true, runValidators: true }
  );

  return trip ? toTripDto(trip) : null;
}

export async function deleteTrip(
  userId: string,
  tripId: string
): Promise<TripDto | null> {
  if (!isValidTripId(tripId)) {
    return null;
  }

  await connectDB();

  const trip = await Trip.findOneAndDelete({ _id: tripId, userId });

  return trip ? toTripDto(trip) : null;
}
