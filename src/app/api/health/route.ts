import { handleRouteError } from '@/lib/api/handle-route-error';
import { successResponse } from '@/lib/api/response';
import { checkHealth } from '@/services/health.service';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const result = await checkHealth();
    const status = result.status === 'ok' ? 200 : 503;

    return successResponse(result, status);
  } catch (error) {
    return handleRouteError(error, 'GET /api/health');
  }
}
