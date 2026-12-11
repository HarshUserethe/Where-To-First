'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle, Plus, Save } from 'lucide-react';
import Dialog from '@/components/shared/Dialog';
import {
  createTripRequest,
  updateTripRequest,
} from '@/features/trips/lib/trip-api';
import {
  TRIP_STATUS_LABELS,
  toDateInputValue,
} from '@/features/trips/lib/trip-format';
import {
  updateTripSchema,
  type TripFormInput,
  type UpdateTripInput,
} from '@/features/trips/validations/trip';
import { TRIP_STATUSES, type TripDto } from '@/types/trip';
import './Trips.css';

type TripFormDialogProps = {
  open: boolean;
  mode: 'create' | 'edit';
  trip?: TripDto | null;
  onClose: () => void;
  onSaved: (trip: TripDto) => void;
};

const emptyValues: TripFormInput = {
  name: '',
  destination: '',
  description: '',
  status: 'upcoming',
  startDate: '',
  endDate: '',
};

function toFormValues(trip?: TripDto | null): TripFormInput {
  if (!trip) {
    return emptyValues;
  }

  return {
    name: trip.name,
    destination: trip.destination,
    description: trip.description ?? '',
    status: trip.status,
    startDate: toDateInputValue(trip.startDate),
    endDate: toDateInputValue(trip.endDate),
  };
}

export default function TripFormDialog({
  open,
  mode,
  trip,
  onClose,
  onSaved,
}: TripFormDialogProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TripFormInput, unknown, UpdateTripInput>({
    resolver: zodResolver(updateTripSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    reset(toFormValues(trip));
  }, [open, trip, reset]);

  function handleClose() {
    setFormError(null);
    onClose();
  }

  async function onSubmit(values: UpdateTripInput) {
    setFormError(null);

    try {
      const saved =
        mode === 'edit' && trip
          ? await updateTripRequest(trip.id, values)
          : await createTripRequest(values);

      onSaved(saved);
      handleClose();
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : 'Unable to save this trip. Please try again.'
      );
    }
  }

  return (
    <Dialog
      open={open}
      title={mode === 'create' ? 'Create a trip' : 'Edit trip'}
      description={
        mode === 'create'
          ? 'Add the details for your next journey.'
          : 'Update the details for this trip.'
      }
      onClose={handleClose}
    >
      <form className="trip-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        {formError ? (
          <div className="trip-form-error" role="alert">
            {formError}
          </div>
        ) : null}

        <div className="trip-field">
          <label className="trip-label" htmlFor="trip-name">
            Trip name
          </label>
          <input
            className="trip-input"
            id="trip-name"
            type="text"
            placeholder="Himalayan road trip"
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'trip-name-error' : undefined}
            {...register('name')}
          />
          {errors.name ? (
            <p className="trip-error" id="trip-name-error">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="trip-field">
          <label className="trip-label" htmlFor="trip-destination">
            Destination
          </label>
          <input
            className="trip-input"
            id="trip-destination"
            type="text"
            placeholder="Manali, Himachal Pradesh"
            aria-invalid={errors.destination ? 'true' : 'false'}
            aria-describedby={
              errors.destination ? 'trip-destination-error' : undefined
            }
            {...register('destination')}
          />
          {errors.destination ? (
            <p className="trip-error" id="trip-destination-error">
              {errors.destination.message}
            </p>
          ) : null}
        </div>

        <div className="trip-field">
          <label className="trip-label" htmlFor="trip-status">
            Status
          </label>
          <select className="trip-select" id="trip-status" {...register('status')}>
            {TRIP_STATUSES.map((status) => (
              <option key={status} value={status}>
                {TRIP_STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </div>

        <div className="trip-form-row">
          <div className="trip-field">
            <label className="trip-label" htmlFor="trip-start-date">
              Start date
            </label>
            <input
              className="trip-input"
              id="trip-start-date"
              type="date"
              aria-invalid={errors.startDate ? 'true' : 'false'}
              aria-describedby={
                errors.startDate ? 'trip-start-date-error' : undefined
              }
              {...register('startDate')}
            />
            {errors.startDate ? (
              <p className="trip-error" id="trip-start-date-error">
                {errors.startDate.message}
              </p>
            ) : null}
          </div>

          <div className="trip-field">
            <label className="trip-label" htmlFor="trip-end-date">
              End date
            </label>
            <input
              className="trip-input"
              id="trip-end-date"
              type="date"
              aria-invalid={errors.endDate ? 'true' : 'false'}
              aria-describedby={
                errors.endDate ? 'trip-end-date-error' : undefined
              }
              {...register('endDate')}
            />
            {errors.endDate ? (
              <p className="trip-error" id="trip-end-date-error">
                {errors.endDate.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="trip-field">
          <label className="trip-label" htmlFor="trip-description">
            Description
          </label>
          <textarea
            className="trip-textarea"
            id="trip-description"
            rows={4}
            placeholder="Notes, plans, or anything worth remembering."
            aria-invalid={errors.description ? 'true' : 'false'}
            aria-describedby={
              errors.description ? 'trip-description-error' : undefined
            }
            {...register('description')}
          />
          {errors.description ? (
            <p className="trip-error" id="trip-description-error">
              {errors.description.message}
            </p>
          ) : null}
        </div>

        <div className="trip-form-actions">
          <button
            className="trip-btn trip-btn-ghost"
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button className="trip-btn trip-btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <LoaderCircle className="trip-spinner" size={17} />
            ) : mode === 'create' ? (
              <Plus size={17} />
            ) : (
              <Save size={17} />
            )}
            {isSubmitting
              ? 'Saving...'
              : mode === 'create'
                ? 'Create trip'
                : 'Save changes'}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
