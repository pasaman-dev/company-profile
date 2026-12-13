import { onRequestGet as handleAuth } from '../functions/api/auth';
import { onRequestGet as handleCallback } from '../functions/api/callback';

interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

interface WorkerEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  AUTH_RATE_LIMITER?: RateLimitBinding;
  API_KILL_SWITCH?: string;
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
}

function jsonGuard(status: number, body: Record<string, unknown>, retryAfter: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Retry-After': String(retryAfter),
    },
  });
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      if ((env.API_KILL_SWITCH || '').trim().toLowerCase() === 'true') {
        return jsonGuard(
          503,
          {
            error: 'api_paused',
            message: 'Endpoint autentikasi dijeda sementara untuk menjaga kuota gratis.',
          },
          300
        );
      }

      if (env.AUTH_RATE_LIMITER) {
        const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
        const allowed = await env.AUTH_RATE_LIMITER.limit({ key: `auth:${ip}` });
        if (!allowed.success) {
          return jsonGuard(
            429,
            {
              error: 'rate_limited',
              message: 'Terlalu banyak permintaan autentikasi. Coba lagi dalam 1 menit.',
            },
            60
          );
        }
      }

      if (request.method === 'GET' && url.pathname === '/api/auth') {
        return handleAuth({ request, env });
      }

      if (request.method === 'GET' && url.pathname === '/api/callback') {
        return handleCallback({ request, env });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
