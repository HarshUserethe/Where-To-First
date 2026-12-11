import Link from 'next/link';
import { MapPinOff } from 'lucide-react';
import '@/features/trips/components/Trips.css';

export default function TripNotFound() {
  return (
    <div className="trip-not-found">
      <MapPinOff aria-hidden="true" size={44} />
      <h2>Trip not found</h2>
      <p>This trip may have been deleted or is not available to your account.</p>
      <Link className="trip-btn trip-btn-primary" href="/trips">
        Back to trips
      </Link>
    </div>
  );
}
