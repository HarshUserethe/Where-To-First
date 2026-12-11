import 'server-only';
import type { NextResponse } from 'next/server';
import { isAppError } from '@/lib/errors/app-error';
import { logger } from '@/lib/logger';
import { errorResponse } from '@/lib/api/response';

function getErrorContext(error: unknown): Record<string, unknown> {
  if (error instanceof Error) {
    return {
      error: error.name,
      message: error.message,
      stack: error.stack,
    };
  }

  return { error: String(error) };
}

export function handleRouteError(error: unknown, route: string): NextResponse {
  if (isAppError(error)) {
    if (error.statusCode >= 500) {
      logger.error(`API error in ${route}`, {
        code: error.code,
        statusCode: error.statusCode,
        ...getErrorContext(error),
      });
    } else {
      logger.warn(`API error in ${route}`, {
        code: error.code,
        statusCode: error.statusCode,
        ...getErrorContext(error),
      });
    }

    return errorResponse(error.code, error.message, error.statusCode);
  }

  logger.error(`Unexpected API error in ${route}`, getErrorContext(error));
  return errorResponse('INTERNAL_SERVER_ERROR', 'An unexpected error occurred.', 500);
}
