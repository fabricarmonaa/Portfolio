import { ContactMessage } from '../entities/ContactMessage.js';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sanitizeText = (value) => value.replace(/[<>$]/g, '').trim();

export const validateContactPayload = ({ name = '', email = '', message = '' }) => {
  const cleanName = sanitizeText(String(name));
  const cleanEmail = String(email).trim().toLowerCase();
  const cleanMessage = sanitizeText(String(message));

  if (!cleanName || cleanName.length < 2) {
    throw Object.assign(new Error('El nombre es obligatorio y debe tener al menos 2 caracteres.'), { statusCode: 400 });
  }
  if (!emailRegex.test(cleanEmail)) {
    throw Object.assign(new Error('El email no tiene un formato válido.'), { statusCode: 400 });
  }
  if (!cleanMessage || cleanMessage.length < 10) {
    throw Object.assign(new Error('El mensaje es obligatorio y debe tener al menos 10 caracteres.'), { statusCode: 400 });
  }
  if (cleanMessage.length > 2000) {
    throw Object.assign(new Error('El mensaje es demasiado largo.'), { statusCode: 400 });
  }

  return new ContactMessage({ name: cleanName, email: cleanEmail, message: cleanMessage });
};
