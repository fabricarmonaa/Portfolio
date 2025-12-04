import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => (
  <article className="section-card p-0 overflow-hidden flex flex-col h-full">
    <div
      className="h-36 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1200&q=80')"
      }}
    ></div>
    <div className="p-6 flex-1 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        {project.featured ? (
          <span className="px-3 py-1 rounded-full text-xs bg-primary/10 text-primary">Destacado</span>
        ) : null}
      </div>
      <p className="text-slate-600 dark:text-slate-300">{project.shortDescription}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400">Stack: {project.techStack}</p>
      <div className="flex flex-wrap gap-3 pt-2 mt-auto">
        <Link to={`/projects/${project.slug}`} className="btn-secondary text-sm">
          Ver detalle
        </Link>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm inline-flex items-center gap-1 text-primary dark:text-accent hover:underline"
          >
            Código
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 7l-10 10M8 7h9v9" />
            </svg>
          </a>
        )}
      </div>
    </div>
  </article>
);

export default ProjectCard;
