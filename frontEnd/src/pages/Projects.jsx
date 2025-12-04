import { useEffect, useState } from 'react';
import SectionHeader from '../components/SectionHeader.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { fetchProjects } from '../config/api.js';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProjects()
      .then(setProjects)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <SectionHeader
        eyebrow="Proyectos"
        title="Portfolio seleccionado"
        subtitle="Casos de uso variados: landings, dashboards, automatizaciones y productos SaaS."
      />
      {error && <p className="text-red-600">{error}</p>}
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
