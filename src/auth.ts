import NextAuth, { CredentialsSignin } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { headers } from 'next/headers';
import { authConfig } from '@/auth.config';
import {
  LOGIN_EMAIL_RATE_LIMIT,
  LOGIN_IP_RATE_LIMIT,
} from '@/features/auth/lib/rate-limit-policy';
import { loginSchema } from '@/features/auth/validations/auth';
import { getServerEnv } from '@/lib/env';
import { getClientIp } from '@/lib/security/client-ip';
import { checkRateLimit, hashRateLimitIdentifier } from '@/lib/security/rate-limit';
import { authenticateUser } from '@/services/user.service';

const { AUTH_SECRET } = getServerEnv();

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  secret: AUTH_SECRET,
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        const parsedCredentials = loginSchema.safeParse(credentials);

        if (!parsedCredentials.success) {
          return null;
        }

        const requestHeaders = await headers();
        const clientIp = getClientIp(requestHeaders);
        const emailIdentifier = hashRateLimitIdentifier(parsedCredentials.data.email);

        const [ipRateLimit, emailRateLimit] = await Promise.all([
          checkRateLimit({
            identifier: `login:ip:${clientIp}`,
            ...LOGIN_IP_RATE_LIMIT,
          }),
          checkRateLimit({
            identifier: `login:email:${emailIdentifier}`,
            ...LOGIN_EMAIL_RATE_LIMIT,
          }),
        ]);

        if (!ipRateLimit.allowed || !emailRateLimit.allowed) {
          const error = new CredentialsSignin();
          error.code = 'rate_limited';
          throw error;
        }

        return authenticateUser(parsedCredentials.data);
      },
    }),
  ],
});
