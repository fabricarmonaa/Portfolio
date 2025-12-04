import { ProjectRepository } from '../../../domain/repositories/ProjectRepository.js';
import { Project } from '../../../domain/entities/Project.js';

export class MysqlProjectRepository extends ProjectRepository {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  async getAll() {
    const [rows] = await this.pool.query(
      `SELECT id, title, slug, short_description, long_description, tech_stack, github_url, demo_url, featured, created_at
       FROM projects
       ORDER BY created_at DESC`
    );
    return rows.map((row) =>
      new Project({
        id: row.id,
        title: row.title,
        slug: row.slug,
        shortDescription: row.short_description,
        longDescription: row.long_description,
        techStack: row.tech_stack,
        githubUrl: row.github_url,
        demoUrl: row.demo_url,
        featured: row.featured,
        createdAt: row.created_at
      })
    );
  }

  async getBySlug(slug) {
    const [rows] = await this.pool.query(
      `SELECT id, title, slug, short_description, long_description, tech_stack, github_url, demo_url, featured, created_at
       FROM projects
       WHERE slug = ?
       LIMIT 1`,
      [slug]
    );
    const row = rows[0];
    if (!row) return null;
    return new Project({
      id: row.id,
      title: row.title,
      slug: row.slug,
      shortDescription: row.short_description,
      longDescription: row.long_description,
      techStack: row.tech_stack,
      githubUrl: row.github_url,
      demoUrl: row.demo_url,
      featured: row.featured,
      createdAt: row.created_at
    });
  }
}
