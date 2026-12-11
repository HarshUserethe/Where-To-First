import 'server-only';
import { connectDB, getDatabaseStatus } from '@/lib/db/mongoose';
import { logger } from '@/lib/logger';

export type HealthCheckResult = {
  status: 'ok' | 'degraded';
  database: 'connected' | 'disconnected';
  checkedAt: string;
};

export async function checkHealth(): Promise<HealthCheckResult> {
  const checkedAt = new Date().toISOString();

  try {
    await connectDB();
    const database = getDatabaseStatus() === 'connected' ? 'connected' : 'disconnected';

    return {
      status: database === 'connected' ? 'ok' : 'degraded',
      database,
      checkedAt,
    };
  } catch (error) {
    logger.error('Database health check failed.', {
      error: error instanceof Error ? error.name : 'UnknownError',
      message: error instanceof Error ? error.message : String(error),
    });

    return {
      status: 'degraded',
      database: 'disconnected',
      checkedAt,
    };
  }
}
