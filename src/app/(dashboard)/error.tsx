'use client';

import ErrorState from '@/components/shared/ErrorState';

export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorState
      title="Unable to load this page"
      message="Something went wrong while loading this page. Please try again."
      onRetry={reset}
    />
  );
}
