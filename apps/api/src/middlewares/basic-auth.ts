import { createHash, timingSafeEqual } from 'node:crypto';
import type { RequestHandler } from 'express';

type Credentials = {
  username: string;
  password: string;
};

function digest(value: string) {
  return createHash('sha256').update(value).digest();
}

function isSameSecret(received: string, expected: string) {
  return timingSafeEqual(digest(received), digest(expected));
}

function readCredentials(authorization = ''): Credentials {
  const [scheme, encoded = ''] = authorization.split(' ');

  if (scheme !== 'Basic') {
    return { username: '', password: '' };
  }

  const decoded = Buffer.from(encoded, 'base64').toString();
  const separatorIndex = decoded.indexOf(':');

  return {
    username: decoded.slice(0, separatorIndex),
    password: decoded.slice(separatorIndex + 1),
  };
}

export function basicAuth(expected: Credentials): RequestHandler {
  return (req, res, next) => {
    const received = readCredentials(req.headers.authorization);
    const isUsernameRight = isSameSecret(received.username, expected.username);
    const isPasswordRight = isSameSecret(received.password, expected.password);

    if (isUsernameRight && isPasswordRight) {
      next();
      return;
    }

    res.setHeader('WWW-Authenticate', 'Basic realm="Bazaro API docs", charset="UTF-8"');
    res.status(401).json({ error: res.locals.t('errors.unauthenticated') });
  };
}
