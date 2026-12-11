import 'server-only';
import { model, models, Schema, type Model } from 'mongoose';

export interface RateLimitEntry {
  key: string;
  count: number;
  expiresAt: Date;
}

const rateLimitSchema = new Schema<RateLimitEntry>({
  key: {
    type: String,
    required: true,
    unique: true,
  },
  count: {
    type: Number,
    required: true,
    default: 0,
    min: 0,
  },
  expiresAt: {
    type: Date,
    required: true,
    index: {
      expires: 0,
    },
  },
});

export type RateLimitModel = Model<RateLimitEntry>;

export const RateLimit: RateLimitModel =
  (models.RateLimit as RateLimitModel | undefined) ??
  model<RateLimitEntry>('RateLimit', rateLimitSchema);
