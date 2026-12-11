import 'server-only';
import {
  model,
  models,
  Schema,
  type HydratedDocument,
  type Model,
  type Types,
} from 'mongoose';
import { TRIP_STATUSES, type TripStatus } from '@/types/trip';

export interface Trip {
  userId: Types.ObjectId;
  name: string;
  destination: string;
  description?: string | null;
  status: TripStatus;
  startDate?: Date | null;
  endDate?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const tripSchema = new Schema<Trip>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    destination: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 200,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: null,
    },
    status: {
      type: String,
      enum: TRIP_STATUSES,
      default: 'upcoming',
      required: true,
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

tripSchema.index({ userId: 1, createdAt: -1 });
tripSchema.index({ userId: 1, status: 1, startDate: 1 });

tripSchema.pre('validate', function validateDateRange() {
  if (this.startDate && this.endDate && this.endDate < this.startDate) {
    this.invalidate('endDate', 'End date must be on or after start date.');
  }
});

export type TripDocument = HydratedDocument<Trip>;
export type TripModel = Model<Trip>;

export const Trip: TripModel =
  (models.Trip as TripModel | undefined) ?? model<Trip>('Trip', tripSchema);
