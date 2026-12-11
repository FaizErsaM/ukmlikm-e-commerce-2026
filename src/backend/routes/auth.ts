import { randomUUID, timingSafeEqual } from 'node:crypto';
import { NextFunction, Request, Response, Router } from 'express';

const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;
const sessions = new Map<string, number>();

function credentialsMatch(value: string, expected: string) {
  const valueBuffer = Buffer.from(value);
  const expectedBuffer = Buffer.from(expected);

  return valueBuffer.length === expectedBuffer.length && timingSafeEqual(valueBuffer, expectedBuffer);
}

function getBearerToken(request: Request) {
  const authorization = request.header('authorization');
  return authorization?.startsWith('Bearer ') ? authorization.slice(7) : null;
}

export function requireAdmin(request: Request, response: Response, next: NextFunction) {
  const token = getBearerToken(request);
  const expiresAt = token ? sessions.get(token) : undefined;

  if (!token || !expiresAt || expiresAt <= Date.now()) {
    if (token) sessions.delete(token);
    return response.status(401).json({ message: 'Sesi admin tidak valid atau telah berakhir.' });
  }

  next();
}

const router = Router();

router.post('/login', (request: Request, response: Response) => {
  const username = typeof request.body.username === 'string' ? request.body.username.trim() : '';
  const password = typeof request.body.password === 'string' ? request.body.password : '';
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;

  if (!expectedUsername || !expectedPassword) {
    return response.status(503).json({ message: 'Login admin belum dikonfigurasi di server.' });
  }

  if (!credentialsMatch(username, expectedUsername) || !credentialsMatch(password, expectedPassword)) {
    return response.status(401).json({ message: 'Username atau password tidak valid.' });
  }

  const token = randomUUID();
  sessions.set(token, Date.now() + SESSION_DURATION_MS);
  return response.json({ token, expiresIn: SESSION_DURATION_MS / 1000 });
});

router.post('/logout', requireAdmin, (request: Request, response: Response) => {
  const token = getBearerToken(request);
  if (token) sessions.delete(token);
  return response.status(204).end();
});

export default router;
