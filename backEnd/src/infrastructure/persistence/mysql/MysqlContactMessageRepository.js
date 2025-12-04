import { ContactMessageRepository } from '../../../domain/repositories/ContactMessageRepository.js';
import { ContactMessage } from '../../../domain/entities/ContactMessage.js';

export class MysqlContactMessageRepository extends ContactMessageRepository {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  async create(contactMessage) {
    const [result] = await this.pool.query(
      `INSERT INTO contact_messages (name, email, message, created_at) VALUES (?, ?, ?, ?)`,
      [contactMessage.name, contactMessage.email, contactMessage.message, contactMessage.createdAt]
    );
    return new ContactMessage({ ...contactMessage, id: result.insertId });
  }
}
