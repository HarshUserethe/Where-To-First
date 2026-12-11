'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Map,
  MapPin,
  Pencil,
  Trash2,
} from 'lucide-react';
import DeleteTripDialog from '@/features/trips/components/DeleteTripDialog';
import TripFormDialog from '@/features/trips/components/TripFormDialog';
import {
  formatTripDate,
  formatTripDateRange,
  TRIP_STATUS_LABELS,
} from '@/features/trips/lib/trip-format';
import type { TripDto } from '@/types/trip';
import './Trips.css';

type TripDetailsProps = {
  trip: TripDto;
};

export default function TripDetails({ trip }: TripDetailsProps) {
  const router = useRouter();
  const [currentTrip, setCurrentTrip] = useState(trip);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  function handleSaved(saved: TripDto) {
    setCurrentTrip(saved);
    router.refresh();
  }

  function handleDeleted() {
    router.replace('/trips');
    router.refresh();
  }

  return (
    <section className="trip-detail-page">
      <Link className="trip-back-link" href="/trips">
        <ArrowLeft aria-hidden="true" size={16} />
        Back to trips
      </Link>

      <div className="trip-detail-hero">
        <div>
          <span className={`trip-status trip-status-${currentTrip.status}`}>
            {TRIP_STATUS_LABELS[currentTrip.status]}
          </span>
          <h2>{currentTrip.name}</h2>
          <p className="trip-detail-destination">
            <MapPin aria-hidden="true" size={17} />
            {currentTrip.destination}
          </p>
        </div>
        <div className="trip-detail-actions">
          <button
            className="trip-btn trip-btn-secondary"
            type="button"
            onClick={() => setFormOpen(true)}
          >
            <Pencil size={17} />
            Edit trip
          </button>
          <button
            className="trip-btn trip-btn-danger"
            type="button"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 size={17} />
            Delete
          </button>
        </div>
      </div>

      <div className="trip-detail-grid">
        <div className="trip-detail-card">
          <span className="trip-detail-label">
            <CalendarDays aria-hidden="true" size={15} />
            Travel dates
          </span>
          <strong>
            {formatTripDateRange(currentTrip.startDate, currentTrip.endDate)}
          </strong>
        </div>
        <div className="trip-detail-card">
          <span className="trip-detail-label">Status</span>
          <strong>{TRIP_STATUS_LABELS[currentTrip.status]}</strong>
        </div>
        <div className="trip-detail-card">
          <span className="trip-detail-label">
            <Clock aria-hidden="true" size={15} />
            Created
          </span>
          <strong>{formatTripDate(currentTrip.createdAt)}</strong>
        </div>
      </div>

      <div className="trip-detail-card trip-detail-description-card">
        <h3>About this trip</h3>
        {currentTrip.description ? (
          <p>{currentTrip.description}</p>
        ) : (
          <p className="trip-muted">No description has been added yet.</p>
        )}
      </div>

      <div className="trip-placeholder">
        <div className="trip-placeholder-text">
          <Map aria-hidden="true" size={26} />
          <div>
            <h3>Places &amp; itinerary</h3>
            <p>
              Location planning for this trip is coming in a later phase. Your
              trip details are safely saved.
            </p>
          </div>
        </div>
        <button className="trip-btn trip-btn-ghost" type="button" disabled>
          Add location
        </button>
      </div>

      <TripFormDialog
        open={formOpen}
        mode="edit"
        trip={currentTrip}
        onClose={() => setFormOpen(false)}
        onSaved={handleSaved}
      />

      <DeleteTripDialog
        open={deleteOpen}
        trip={currentTrip}
        onClose={() => setDeleteOpen(false)}
        onDeleted={handleDeleted}
      />
    </section>
  );
}
