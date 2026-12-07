import { onRequestGet as handleAuth } from '../functions/api/auth';
import { onRequestGet as handleCallback } from '../functions/api/callback';

interface WorkerEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/api/auth') {
      return handleAuth({ request, env });
    }

    if (request.method === 'GET' && url.pathname === '/api/callback') {
      return handleCallback({ request, env });
    }

    return env.ASSETS.fetch(request);
  },
};
