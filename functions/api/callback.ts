interface CallbackEnv {
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
}

function getCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return null;
}

function renderOAuthResult(status: 'success' | 'error', payload: unknown): Response {
  const serialized = JSON.stringify(payload).replace(/</g, '\\u003c');
  const html = `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <title>Autentikasi CMS</title>
  </head>
  <body>
    <p>Menyelesaikan proses login...</p>
    <script>
      (function () {
        var message = 'authorization:github:${status}:' + ${JSON.stringify(serialized)};
        var targetOrigin = window.location.origin;
        function receiveMessage(event) {
          if (event.origin !== targetOrigin) return;
          window.opener.postMessage(message, targetOrigin);
          window.removeEventListener('message', receiveMessage, false);
        }
        if (window.opener) {
          window.addEventListener('message', receiveMessage, false);
          window.opener.postMessage('authorizing:github', targetOrigin);
        }
      })();
    </script>
  </body>
</html>`;

  return new Response(html, {
    status: status === 'success' ? 200 : 400,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Set-Cookie': 'oauth_state=; HttpOnly; SameSite=Lax; Path=/api; Max-Age=0',
    },
  });
}

export async function onRequestGet(context: {
  request: Request;
  env: CallbackEnv;
}): Promise<Response> {
  const { request, env } = context;

  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return new Response('Missing GitHub OAuth environment variables.', { status: 500 });
  }

  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookieState = getCookieValue(request.headers.get('Cookie'), 'oauth_state');

  if (!code || !state || !cookieState || state !== cookieState) {
    return renderOAuthResult('error', { message: 'State OAuth tidak valid atau kedaluwarsa.' });
  }

  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'User-Agent': 'pasamandev-cms',
    },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${url.origin}/api/callback`,
    }),
  });

  let tokenData: {
    access_token?: string;
    error?: string;
    error_description?: string;
  };
  try {
    tokenData = (await tokenRes.json()) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };
  } catch {
    return renderOAuthResult('error', {
      message: 'Respons server GitHub tidak valid.',
    });
  }

  if (!tokenRes.ok || !tokenData.access_token) {
    return renderOAuthResult('error', {
      message: tokenData.error_description || tokenData.error || 'Gagal menukar kode OAuth.',
    });
  }

  return renderOAuthResult('success', {
    token: tokenData.access_token,
    provider: 'github',
  });
}
