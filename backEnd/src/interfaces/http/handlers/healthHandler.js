import { sendJson } from '../../../shared/http/response.js';

export const healthHandler = (queries) => async (_req, res) => {
  const payload = await queries.health();
  sendJson(res, 200, payload);
};
