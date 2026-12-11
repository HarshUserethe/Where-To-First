import type { NextAuthConfig } from 'next-auth';

const SEVEN_DAYS_IN_SECONDS = 60 * 60 * 24 * 7;

export const authConfig = {
  providers: [],
  trustHost: true,
  session: {
    strategy: 'jwt',
    maxAge: SEVEN_DAYS_IN_SECONDS,
  },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    jwt({ token, user }) {
      if (user?.id) {
        token.id = user.id;
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = typeof token.id === 'string' ? token.id : token.sub ?? '';
      }

      return session;
    },
  },
} satisfies NextAuthConfig;
