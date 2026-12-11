import TripDetails from '@/features/trips/components/TripDetails';
import { requireAuth } from '@/lib/auth/session';
import { getTripById } from '@/services/trip.service';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

type TripDetailsPageProps = {
  params: Promise<{ tripId: string }>;
};

export default async function TripDetailsPage({ params }: TripDetailsPageProps) {
  const user = await requireAuth();
  const { tripId } = await params;
  const trip = await getTripById(user.id, tripId);

  if (!trip) {
    notFound();
  }

  return <TripDetails trip={trip} />;
}
