export class Project {
  constructor({
    id = null,
    title,
    slug,
    shortDescription,
    longDescription,
    techStack,
    githubUrl,
    demoUrl,
    featured = false,
    createdAt = new Date()
  }) {
    this.id = id;
    this.title = title;
    this.slug = slug;
    this.shortDescription = shortDescription;
    this.longDescription = longDescription;
    this.techStack = techStack;
    this.githubUrl = githubUrl;
    this.demoUrl = demoUrl;
    this.featured = Boolean(featured);
    this.createdAt = createdAt instanceof Date ? createdAt : new Date(createdAt);
  }
}
