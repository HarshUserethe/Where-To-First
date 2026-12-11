import 'server-only';
import { compare, hash } from 'bcryptjs';

const PASSWORD_HASH_ROUNDS = 12;
const DUMMY_PASSWORD_HASH = '$2b$12$ITu7Tcc6crtZ55DZJ5961uFkRNj6Q.nPY8K4ooDar35AfHuXF4JOi';

export async function hashPassword(password: string): Promise<string> {
  return hash(password, PASSWORD_HASH_ROUNDS);
}

export async function verifyPassword(
  password: string,
  passwordHash: string | null | undefined
): Promise<boolean> {
  const hashToCompare = passwordHash ?? DUMMY_PASSWORD_HASH;
  const matches = await compare(password, hashToCompare);

  return passwordHash ? matches : false;
}
