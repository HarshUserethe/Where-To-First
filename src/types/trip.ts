export const TRIP_STATUSES = ['upcoming', 'active', 'completed'] as const;

export type TripStatus = (typeof TRIP_STATUSES)[number];

export type TripDto = {
  id: string;
  name: string;
  destination: string;
  description: string | null;
  status: TripStatus;
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
};
