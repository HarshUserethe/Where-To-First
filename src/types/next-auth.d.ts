import type { DefaultSession } from 'next-auth';

type DefaultSessionUser = NonNullable<DefaultSession['user']>;

declare module 'next-auth' {
  interface Session {
    user: DefaultSessionUser & {
      id: string;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
  }
}
