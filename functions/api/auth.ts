interface AuthEnv {
  GITHUB_CLIENT_ID?: string;
}

export async function onRequestGet(context: { request: Request; env: AuthEnv }): Promise<Response> {
  const { request, env } = context;

  if (!env.GITHUB_CLIENT_ID) {
    return new Response('Missing GITHUB_CLIENT_ID environment variable.', { status: 500 });
  }

  const url = new URL(request.url);
  const state = crypto.randomUUID();

  const authUrl = new URL('https://github.com/login/oauth/authorize');
  authUrl.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
  authUrl.searchParams.set('redirect_uri', `${url.origin}/api/callback`);
  authUrl.searchParams.set('scope', 'repo,user');
  authUrl.searchParams.set('state', state);

  const isHttps = url.protocol === 'https:';
  const cookieAttrs = [
    `oauth_state=${state}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/api',
    'Max-Age=600',
  ];
  if (isHttps) cookieAttrs.push('Secure');

  return new Response(null, {
    status: 302,
    headers: {
      Location: authUrl.toString(),
      'Set-Cookie': cookieAttrs.join('; '),
    },
  });
}
