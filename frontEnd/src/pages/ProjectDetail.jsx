import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';
import { fetchProjectBySlug } from '../config/api.js';

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProjectBySlug(slug)
      .then(setProject)
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!project) return <p className="text-slate-500">Cargando proyecto...</p>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <SectionHeader eyebrow="Proyecto" title={project.title} subtitle={project.shortDescription} />
      <div className="grid md:grid-cols-3 gap-6 items-start">
        <div className="section-card p-6 md:col-span-2 space-y-4">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
            alt="Vista previa del proyecto"
            className="rounded-xl w-full object-cover max-h-80"
          />
          <p className="text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">{project.longDescription}</p>
        </div>
        <div className="section-card p-6 space-y-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">Stack técnico</p>
          <p className="text-slate-700 dark:text-slate-200">{project.techStack}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Publicado: {new Date(project.createdAt).toLocaleDateString('es-ES')}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {project.githubUrl && (
              <a className="btn-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
                Ver código
              </a>
            )}
            {project.demoUrl && (
              <a className="btn-primary" href={project.demoUrl} target="_blank" rel="noreferrer">
                Ver demo
              </a>
            )}
            <Link to="/projects" className="text-primary dark:text-accent hover:underline inline-flex items-center gap-1">
              ← Volver a proyectos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
