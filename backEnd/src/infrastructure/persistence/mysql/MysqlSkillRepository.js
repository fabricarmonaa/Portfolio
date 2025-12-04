import { SkillRepository } from '../../../domain/repositories/SkillRepository.js';
import { Skill } from '../../../domain/entities/Skill.js';

export class MysqlSkillRepository extends SkillRepository {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  async getAll() {
    const [rows] = await this.pool.query(
      `SELECT id, name, type, level, created_at FROM skills ORDER BY created_at DESC`
    );
    return rows.map((row) =>
      new Skill({
        id: row.id,
        name: row.name,
        type: row.type,
        level: row.level,
        createdAt: row.created_at
      })
    );
  }
}
