const CALLBACK_ORIGIN = 'http://localhost';

export function sanitizeCallbackUrl(value: string | null | undefined): string {
  if (!value || value.includes('\\')) {
    return '/';
  }

  let url: URL;

  try {
    url = new URL(value, CALLBACK_ORIGIN);
  } catch {
    return '/';
  }

  if (url.origin !== CALLBACK_ORIGIN) {
    return '/';
  }

  if (!url.pathname.startsWith('/') || url.pathname.startsWith('//')) {
    return '/';
  }

  if (
    url.pathname === '/login' ||
    url.pathname === '/register' ||
    url.pathname.startsWith('/api/auth')
  ) {
    return '/';
  }

  return `${url.pathname}${url.search}${url.hash}`;
}
