import { validateContactPayload } from '../../domain/validators/contactValidator.js';

export const createContactMessageCommand = (contactRepository) => async (payload) => {
  const contactMessage = validateContactPayload(payload);
  await contactRepository.create(contactMessage);
  return contactMessage;
};
