import 'server-only';
import mongoose, { type ConnectOptions } from 'mongoose';
import { getServerEnv } from '@/lib/env';
import { AppError } from '@/lib/errors/app-error';
import { logger } from '@/lib/logger';

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalWithMongoose = globalThis as typeof globalThis & {
  mongooseCache?: MongooseCache;
};

if (!globalWithMongoose.mongooseCache) {
  globalWithMongoose.mongooseCache = {
    connection: null,
    promise: null,
  };
}

const cached = globalWithMongoose.mongooseCache;

const connectionOptions: ConnectOptions = {
  bufferCommands: false,
  serverSelectionTimeoutMS: 5000,
  maxPoolSize: 10,
};

export async function connectDB(): Promise<typeof mongoose> {
  if (cached.connection) {
    return cached.connection;
  }

  if (!cached.promise) {
    let mongodbUri: string;

    try {
      mongodbUri = getServerEnv().MONGODB_URI;
    } catch (error) {
      throw new AppError(
        'DATABASE_NOT_CONFIGURED',
        'The database environment is not configured.',
        { statusCode: 503, cause: error }
      );
    }

    cached.promise = mongoose
      .connect(mongodbUri, connectionOptions)
      .then((instance) => {
        cached.connection = instance;
        logger.info('MongoDB connection established.');
        return instance;
      })
      .catch((error: unknown) => {
        cached.promise = null;
        logger.error('MongoDB connection failed.', {
          error: error instanceof Error ? error.name : 'UnknownError',
          message: error instanceof Error ? error.message : String(error),
        });
        throw new AppError('DATABASE_CONNECTION_FAILED', 'Unable to connect to the database.', {
          statusCode: 503,
          cause: error,
        });
      });
  }

  return cached.promise;
}

export type DatabaseStatus = 'connected' | 'connecting' | 'disconnected';

export function getDatabaseStatus(): DatabaseStatus {
  switch (mongoose.connection.readyState) {
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    default:
      return 'disconnected';
  }
}
