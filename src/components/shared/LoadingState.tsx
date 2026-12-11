import type { ReactNode } from 'react';
import './states.css';

type LoadingStateProps = {
  message?: string;
  icon?: ReactNode;
};

export default function LoadingState({
  message = 'Loading...',
  icon,
}: LoadingStateProps) {
  return (
    <div className="loading-state">
      {icon}
      <p>{message}</p>
    </div>
  );
}
