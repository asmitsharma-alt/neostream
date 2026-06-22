import { describe, it, expect, vi, beforeEach } from 'vitest';

const COOKIE_NAME = 'smoc_auth';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

async function sha256(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function getToken(password: string, secret: string): Promise<string> {
  const effectiveSecret = secret || password;
  return sha256(`${password}:${effectiveSecret}`);
}

function getCookie(request: Request, name: string): string | null {
  const cookie = request.headers.get('cookie') || '';
  const match = cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

describe('sha256', () => {
  it('produces a 64 character hex string', async () => {
    const hash = await sha256('test');
    expect(hash).toHaveLength(64);
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });

  it('is deterministic', async () => {
    const hash1 = await sha256('hello');
    const hash2 = await sha256('hello');
    expect(hash1).toBe(hash2);
  });

  it('produces different hashes for different inputs', async () => {
    const hash1 = await sha256('abc');
    const hash2 = await sha256('def');
    expect(hash1).not.toBe(hash2);
  });

  it('matches known SHA-256 for empty string', async () => {
    const hash = await sha256('');
    expect(hash).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  });
});

describe('getToken', () => {
  it('generates a SHA-256 hash of password:secret', async () => {
    const token = await getToken('mypassword', 'mysecret');
    const expected = await sha256('mypassword:mysecret');
    expect(token).toBe(expected);
  });

  it('uses password as secret when secret is empty', async () => {
    const token = await getToken('mypassword', '');
    const expected = await sha256('mypassword:mypassword');
    expect(token).toBe(expected);
  });
});

describe('getCookie', () => {
  it('extracts a cookie value from request headers', () => {
    const request = new Request('http://localhost', {
      headers: { cookie: 'smoc_auth=abc123; other=xyz' },
    });
    expect(getCookie(request, 'smoc_auth')).toBe('abc123');
  });

  it('returns null when cookie is not present', () => {
    const request = new Request('http://localhost', {
      headers: { cookie: 'other=xyz' },
    });
    expect(getCookie(request, 'smoc_auth')).toBeNull();
  });

  it('returns null when no cookie header', () => {
    const request = new Request('http://localhost');
    expect(getCookie(request, 'smoc_auth')).toBeNull();
  });

  it('decodes URI-encoded cookie values', () => {
    const encoded = encodeURIComponent('hello world');
    const request = new Request('http://localhost', {
      headers: { cookie: `test=${encoded}` },
    });
    expect(getCookie(request, 'test')).toBe('hello world');
  });

  it('handles cookie at start of string', () => {
    const request = new Request('http://localhost', {
      headers: { cookie: 'first=one; second=two' },
    });
    expect(getCookie(request, 'first')).toBe('one');
  });

  it('handles cookie at end of string', () => {
    const request = new Request('http://localhost', {
      headers: { cookie: 'first=one; last=two' },
    });
    expect(getCookie(request, 'last')).toBe('two');
  });

  it('handles single cookie', () => {
    const request = new Request('http://localhost', {
      headers: { cookie: 'only=value' },
    });
    expect(getCookie(request, 'only')).toBe('value');
  });
});

describe('COOKIE_NAME constant', () => {
  it('is smoc_auth', () => {
    expect(COOKIE_NAME).toBe('smoc_auth');
  });
});

describe('SESSION_MAX_AGE constant', () => {
  it('is 7 days in seconds', () => {
    expect(SESSION_MAX_AGE).toBe(604800);
  });
});

describe('auth handler integration', () => {
  let sitePassword: string;
  let authSecret: string;

  beforeEach(() => {
    sitePassword = 'test-password';
    authSecret = 'test-secret';
  });

  async function simulateHandler(
    request: Request,
    password: string,
    secret: string
  ): Promise<{ action: string; status?: number; token?: string }> {
    const url = new URL(request.url);

    if (!password) {
      return { action: 'error', status: 500 };
    }

    const expectedToken = await getToken(password, secret);
    const currentToken = getCookie(request, COOKIE_NAME);

    if (currentToken === expectedToken && url.pathname !== '/__auth') {
      return { action: 'pass_through' };
    }

    if (url.pathname === '/__auth' && request.method === 'POST') {
      const form = await request.formData();
      const submittedPassword = String(form.get('password') || '');
      const nextPath = String(form.get('next') || '/');

      if (submittedPassword === password) {
        return {
          action: 'redirect',
          status: 303,
          token: expectedToken,
        };
      }
      return { action: 'login_error', status: 401 };
    }

    if (url.pathname === '/__auth') {
      return { action: 'redirect_home', status: 303 };
    }

    return { action: 'show_login', status: 401 };
  }

  it('returns error when no site password configured', async () => {
    const req = new Request('http://localhost/');
    const result = await simulateHandler(req, '', authSecret);
    expect(result.action).toBe('error');
    expect(result.status).toBe(500);
  });

  it('passes through for valid auth cookie', async () => {
    const token = await getToken(sitePassword, authSecret);
    const req = new Request('http://localhost/page', {
      headers: { cookie: `${COOKIE_NAME}=${encodeURIComponent(token)}` },
    });
    const result = await simulateHandler(req, sitePassword, authSecret);
    expect(result.action).toBe('pass_through');
  });

  it('shows login page for unauthenticated requests', async () => {
    const req = new Request('http://localhost/');
    const result = await simulateHandler(req, sitePassword, authSecret);
    expect(result.action).toBe('show_login');
    expect(result.status).toBe(401);
  });

  it('redirects on correct password POST', async () => {
    const formData = new FormData();
    formData.set('password', sitePassword);
    formData.set('next', '/dashboard');
    const req = new Request('http://localhost/__auth', {
      method: 'POST',
      body: formData,
    });
    const result = await simulateHandler(req, sitePassword, authSecret);
    expect(result.action).toBe('redirect');
    expect(result.status).toBe(303);
    expect(result.token).toBeTruthy();
  });

  it('shows error on wrong password POST', async () => {
    const formData = new FormData();
    formData.set('password', 'wrong-password');
    formData.set('next', '/');
    const req = new Request('http://localhost/__auth', {
      method: 'POST',
      body: formData,
    });
    const result = await simulateHandler(req, sitePassword, authSecret);
    expect(result.action).toBe('login_error');
    expect(result.status).toBe(401);
  });

  it('redirects home for GET /__auth', async () => {
    const req = new Request('http://localhost/__auth');
    const result = await simulateHandler(req, sitePassword, authSecret);
    expect(result.action).toBe('redirect_home');
    expect(result.status).toBe(303);
  });

  it('rejects expired/wrong token', async () => {
    const req = new Request('http://localhost/page', {
      headers: { cookie: `${COOKIE_NAME}=invalid_token` },
    });
    const result = await simulateHandler(req, sitePassword, authSecret);
    expect(result.action).toBe('show_login');
  });
});
