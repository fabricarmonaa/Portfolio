import { parseJsonBody } from '../../../shared/http/bodyParser.js';
import { sendJson } from '../../../shared/http/response.js';

export const contactHandler = (commands) => async (req, res) => {
  const payload = await parseJsonBody(req);
  const saved = await commands.createContact(payload);
  sendJson(res, 201, { message: 'Mensaje recibido', data: saved });
};
