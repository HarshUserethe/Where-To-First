'use client';

import ErrorState from '@/components/shared/ErrorState';

export default function TripsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorState
      title="Unable to load trips"
      message="Something went wrong while loading your trips. Please try again."
      onRetry={reset}
    />
  );
}
