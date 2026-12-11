'use client';

import { AlertTriangle } from 'lucide-react';
import './states.css';

type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

export default function ErrorState({
  title = 'Something went wrong',
  message = 'Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="error-state">
      <AlertTriangle size={32} />
      <h2>{title}</h2>
      <p>{message}</p>
      {onRetry ? (
        <button type="button" className="error-retry" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  );
}
