import 'server-only';
import { createHash } from 'node:crypto';
import { connectDB } from '@/lib/db/mongoose';
import { RateLimit, type RateLimitEntry } from '@/models/RateLimit';

const DUPLICATE_KEY_ERROR_CODE = 11000;

export type RateLimitOptions = {
  identifier: string;
  limit: number;
  windowMs: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  resetAt: Date;
};

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: unknown }).code === DUPLICATE_KEY_ERROR_CODE
  );
}

export function hashRateLimitIdentifier(value: string): string {
  return createHash('sha256').update(value.trim().toLowerCase()).digest('hex');
}

export async function checkRateLimit({
  identifier,
  limit,
  windowMs,
}: RateLimitOptions): Promise<RateLimitResult> {
  await connectDB();

  const now = Date.now();
  const windowId = Math.floor(now / windowMs);
  const key = `${identifier}:${windowId}`;
  const expiresAt = new Date((windowId + 1) * windowMs);
  const increment = {
    $inc: { count: 1 },
    $setOnInsert: { key, expiresAt },
  };

  let entry: RateLimitEntry | null;

  try {
    entry = await RateLimit.findOneAndUpdate({ key }, increment, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }).lean<RateLimitEntry>();
  } catch (error) {
    if (!isDuplicateKeyError(error)) {
      throw error;
    }

    entry = await RateLimit.findOneAndUpdate(
      { key },
      { $inc: { count: 1 } },
      { new: true }
    ).lean<RateLimitEntry>();
  }

  const count = entry?.count ?? 1;

  return {
    allowed: count <= limit,
    remaining: Math.max(0, limit - count),
    resetAt: expiresAt,
  };
}
