export const sendJson = (res, statusCode, body) => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
};

export const handleServerError = (res, error) => {
  const message = error?.message || 'Unexpected error';
  const statusCode = error?.statusCode || (message.toLowerCase().includes('no encontrado') ? 404 : 500);
  sendJson(res, statusCode, { message });
};
