import http from 'node:http';
import { env } from './config/env.js';
import { container } from './infrastructure/http/container.js';
import { createRouter } from './interfaces/http/router.js';
import { handleServerError } from './shared/http/response.js';

const applyCors = (req, res) => {
  const requestOrigin = req.headers.origin;
  const allowOrigin = env.allowedOrigins.length
    ? env.allowedOrigins.includes(requestOrigin)
      ? requestOrigin
      : env.allowedOrigins[0]
    : '*';

  res.setHeader('Access-Control-Allow-Origin', allowOrigin || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
};

const router = createRouter(container.queries, container.commands);

const server = http.createServer(async (req, res) => {
  applyCors(req, res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    await router(req, res);
  } catch (error) {
    handleServerError(res, error);
  }
});

server.listen(env.port, () => {
  console.log(`Portfolio API running on port ${env.port}`);
});
