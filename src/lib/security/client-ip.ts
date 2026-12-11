import 'server-only';

export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get('x-forwarded-for');

  if (forwardedFor) {
    const firstAddress = forwardedFor.split(',')[0]?.trim();

    if (firstAddress) {
      return firstAddress;
    }
  }

  return (
    headers.get('x-real-ip')?.trim() ||
    headers.get('cf-connecting-ip')?.trim() ||
    headers.get('x-vercel-forwarded-for')?.trim() ||
    'unknown'
  );
}
