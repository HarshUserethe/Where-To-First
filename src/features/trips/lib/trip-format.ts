import type { TripStatus } from '@/types/trip';

export const TRIP_STATUS_LABELS: Record<TripStatus, string> = {
  upcoming: 'Upcoming',
  active: 'Active',
  completed: 'Completed',
};

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatTripDate(value: string | null): string {
  if (!value) {
    return 'Not set';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Not set';
  }

  return dateFormatter.format(date);
}

export function formatTripDateRange(startDate: string | null, endDate: string | null): string {
  if (startDate && endDate) {
    return `${formatTripDate(startDate)} - ${formatTripDate(endDate)}`;
  }

  if (startDate) {
    return `From ${formatTripDate(startDate)}`;
  }

  if (endDate) {
    return `Until ${formatTripDate(endDate)}`;
  }

  return 'Dates not set';
}

export function toDateInputValue(value: string | null): string {
  if (!value) {
    return '';
  }

  return value.slice(0, 10);
}
