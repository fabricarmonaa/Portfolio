import { sendJson } from '../../../shared/http/response.js';

export const skillsHandler = (queries) => async (_req, res) => {
  const skills = await queries.skills();
  sendJson(res, 200, skills);
};
