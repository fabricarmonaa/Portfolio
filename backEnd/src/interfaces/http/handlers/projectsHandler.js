import { sendJson } from '../../../shared/http/response.js';

export const projectsHandler = (queries) => async (_req, res) => {
  const projects = await queries.projects();
  sendJson(res, 200, projects);
};

export const projectBySlugHandler = (queries) => async (req, res, params) => {
  const project = await queries.projectBySlug(params.slug);
  if (!project) {
    sendJson(res, 404, { message: 'Proyecto no encontrado' });
    return;
  }
  sendJson(res, 200, project);
};
