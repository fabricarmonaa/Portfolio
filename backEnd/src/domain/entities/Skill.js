export class Skill {
  constructor({ id = null, name, type, level, createdAt = new Date() }) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.level = level;
    this.createdAt = createdAt instanceof Date ? createdAt : new Date(createdAt);
  }
}
