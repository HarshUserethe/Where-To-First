import LoadingState from '@/components/shared/LoadingState';
import { LoaderCircle } from 'lucide-react';

export default function TripsLoading() {
  return <LoadingState message="Loading your trips..." icon={<LoaderCircle size={32} />} />;
}
