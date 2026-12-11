import LoadingState from '@/components/shared/LoadingState';
import { LoaderCircle } from 'lucide-react';

export default function TripDetailsLoading() {
  return <LoadingState message="Loading trip details..." icon={<LoaderCircle size={32} />} />;
}
