const COOKIE_NAME = 'smoc_auth';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 10;
const loginAttempts = new Map<string, { count: number; firstAttempt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = loginAttempts.get(ip);
  if (!record || now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return false;
  }
  record.count++;
  return record.count > RATE_LIMIT_MAX_ATTEMPTS;
}

function getClientIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || request.headers.get('x-real-ip')
    || 'unknown';
}

declare const Deno: {
  env: {
    get(name: string): string | undefined;
  };
};

function getEnv(name: string): string {
  return Deno.env.get(name) || '';
}

async function sha256(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function getToken(password: string): Promise<string> {
  const secret = getEnv('SITE_AUTH_SECRET') || password;
  return sha256(`${password}:${secret}`);
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getCookie(request: Request, name: string): string | null {
  const cookie = request.headers.get('cookie') || '';
  const match = cookie.match(new RegExp(`(?:^|; )${escapeRegExp(name)}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function loginPage(nextPath: string, hasError = false): Response {
  const error = hasError ? '<p class="error">Wrong password</p>' : '';
  return new Response(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>SMOC Play</title>
    <style>
      * { box-sizing: border-box; }
      body {
        min-height: 100vh;
        margin: 0;
        display: grid;
        place-items: center;
        padding: 24px;
        background: #fafafa;
        color: #121212;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      form {
        width: min(420px, 100%);
        display: grid;
        gap: 18px;
        padding: 26px;
        background: #fff;
        border: 3px solid #121212;
        border-radius: 24px;
        box-shadow: 8px 8px 0 #121212;
      }
      h1 { margin: 0; font-size: 30px; line-height: 1; font-weight: 950; letter-spacing: -0.04em; }
      p { margin: 4px 0 0; font-size: 14px; font-weight: 700; opacity: 0.65; }
      input, button {
        width: 100%;
        height: 52px;
        border: 3px solid #121212;
        border-radius: 18px;
        font: inherit;
        font-weight: 850;
      }
      input { padding: 0 16px; box-shadow: 4px 4px 0 #121212; }
      button {
        background: #90f1ef;
        text-transform: uppercase;
        cursor: pointer;
        box-shadow: 4px 4px 0 #121212;
      }
      .error { color: #d71952; opacity: 1; font-size: 13px; text-transform: uppercase; }
    </style>
  </head>
  <body>
    <form method="post" action="/__auth">
      <div>
        <h1>SMOC Play</h1>
        <p>Enter password to continue</p>
      </div>
      <input type="hidden" name="next" value="${nextPath.replace(/"/g, '&quot;')}" />
      <div>
        <input name="password" type="password" placeholder="Password" autofocus />
        ${error}
      </div>
      <button type="submit">Enter</button>
    </form>
  </body>
</html>`, {
    status: 401,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

export default async (request: Request, context: { next: () => Promise<Response> }) => {
  const url = new URL(request.url);
  const sitePassword = getEnv('SITE_PASSWORD');

  if (!sitePassword) {
    return new Response('SITE_PASSWORD is not configured in Netlify environment variables.', {
      status: 500,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  const expectedToken = await getToken(sitePassword);
  const currentToken = getCookie(request, COOKIE_NAME);
  if (currentToken === expectedToken && url.pathname !== '/__auth') {
    return context.next();
  }

  if (url.pathname === '/__auth' && request.method === 'POST') {
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return new Response('Too many login attempts. Please try again later.', {
        status: 429,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'retry-after': '900',
        },
      });
    }

    const form = await request.formData();
    const password = String(form.get('password') || '');
    const rawNext = String(form.get('next') || '/');
    const nextPath = rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/';
    if (password === sitePassword) {
      return new Response(null, {
        status: 303,
        headers: {
          location: nextPath,
          'set-cookie': `${COOKIE_NAME}=${encodeURIComponent(expectedToken)}; Path=/; Max-Age=${SESSION_MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
          'cache-control': 'no-store',
        },
      });
    }
    return loginPage(rawNext, true);
  }

  if (url.pathname === '/__auth') {
    return new Response(null, { status: 303, headers: { location: '/' } });
  }

  return loginPage(`${url.pathname}${url.search}`);
};
