import { healthHandler } from './handlers/healthHandler.js';
import { skillsHandler } from './handlers/skillsHandler.js';
import { projectsHandler, projectBySlugHandler } from './handlers/projectsHandler.js';
import { contactHandler } from './handlers/contactHandler.js';
import { sendJson } from '../../shared/http/response.js';

export const createRouter = (queries, commands) => {
  const routes = [
    { method: 'GET', pattern: /^\/api\/health$/, handler: healthHandler(queries) },
    { method: 'GET', pattern: /^\/api\/skills$/, handler: skillsHandler(queries) },
    { method: 'GET', pattern: /^\/api\/projects$/, handler: projectsHandler(queries) },
    {
      method: 'GET',
      pattern: /^\/api\/projects\/([^/]+)$/,
      handler: (req, res, matches) => projectBySlugHandler(queries)(req, res, { slug: matches[1] })
    },
    { method: 'POST', pattern: /^\/api\/contact$/, handler: contactHandler(commands) }
  ];

  return async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const route = routes.find((r) => r.method === req.method && r.pattern.test(url.pathname));

    if (!route) {
      sendJson(res, 404, { message: 'Ruta no encontrada' });
      return;
    }

    const matches = url.pathname.match(route.pattern);
    await route.handler(req, res, matches);
  };
};
