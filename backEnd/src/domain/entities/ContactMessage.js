export class ContactMessage {
  constructor({ id = null, name, email, message, createdAt = new Date() }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.message = message;
    this.createdAt = createdAt instanceof Date ? createdAt : new Date(createdAt);
  }
}
