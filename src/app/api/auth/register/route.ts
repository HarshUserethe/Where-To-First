import { handleRouteError } from '@/lib/api/handle-route-error';
import { successResponse } from '@/lib/api/response';
import { AppError, ValidationError } from '@/lib/errors/app-error';
import { parseOrThrow } from '@/lib/validations/common';
import { getClientIp } from '@/lib/security/client-ip';
import { checkRateLimit } from '@/lib/security/rate-limit';
import { REGISTER_IP_RATE_LIMIT } from '@/features/auth/lib/rate-limit-policy';
import { registerSchema } from '@/features/auth/validations/auth';
import { createUser } from '@/services/user.service';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request.headers);
    const rateLimit = await checkRateLimit({
      identifier: `register:ip:${clientIp}`,
      ...REGISTER_IP_RATE_LIMIT,
    });

    if (!rateLimit.allowed) {
      throw new AppError(
        'RATE_LIMITED',
        'Too many registration attempts. Please try again later.',
        { statusCode: 429 }
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      throw new ValidationError('Invalid JSON body.');
    }

    const input = parseOrThrow(registerSchema, body);
    const user = await createUser({
      name: input.name,
      email: input.email,
      password: input.password,
    });

    return successResponse({ user }, 201);
  } catch (error) {
    return handleRouteError(error, 'POST /api/auth/register');
  }
}
