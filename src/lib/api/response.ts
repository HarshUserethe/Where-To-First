import { NextResponse } from 'next/server';
import type { ApiFailure, ApiSuccess } from '@/types/api';

export function successResponse<T>(data: T, status = 200): NextResponse<ApiSuccess<T>> {
  return NextResponse.json<ApiSuccess<T>>({ ok: true, data }, { status });
}

export function errorResponse(
  code: string,
  message: string,
  status = 500
): NextResponse<ApiFailure> {
  return NextResponse.json<ApiFailure>({ ok: false, error: { code, message } }, { status });
}
