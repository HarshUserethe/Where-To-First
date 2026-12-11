'use client';

import ErrorState from '@/components/shared/ErrorState';

export default function TripDetailsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorState
      title="Unable to load this trip"
      message="Something went wrong while loading the trip. Please try again."
      onRetry={reset}
    />
  );
}
