import { useEffect, useState } from 'react';
import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import SkillCard from '../components/SkillCard.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { fetchSkills, fetchProjects } from '../config/api.js';

const HomePage = () => {
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchSkills()
      .then((data) => setSkills(data))
      .catch(() => setSkills([]));
    fetchProjects()
      .then((data) => setProjects(data))
      .catch(() => setProjects([]));
  }, []);

  return (
    <div className="space-y-16">
      <Hero />

      <section className="max-w-6xl mx-auto space-y-6">
        <SectionHeader
          eyebrow="Sobre mí"
          title="Ejecuto proyectos de principio a fin"
          subtitle="Desde la estrategia hasta la implementación y puesta en producción, acompaño el ciclo completo asegurando entregables claros y medibles."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {[{
            title: 'Discovery y roadmap',
            copy: 'Priorizar funcionalidades con foco en negocio, usuarios y viabilidad técnica.'
          },
          {
            title: 'Arquitectura ligera',
            copy: 'APIs REST limpias con Node nativo, integraciones con SQL y componentes React reusables.'
          },
          {
            title: 'Delivery continuo',
            copy: 'Versionado claro, testing y handoff documentado para equipos de producto y marketing.'
          }].map((item) => (
            <div key={item.title} className="section-card p-5 space-y-2">
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-300">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto space-y-6">
        <SectionHeader
          eyebrow="Skills"
          title="Tecnologías y habilidades clave"
          subtitle="Stack orientado a construir productos robustos, accesibles y listos para escalar."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.slice(0, 6).map((skill) => (
            <SkillCard key={skill.id} name={skill.name} type={skill.type} level={skill.level} />
          ))}
          {!skills.length && <p className="text-slate-500 dark:text-slate-400">Carga dinámica pendiente de datos.</p>}
        </div>
      </section>

      <section className="max-w-6xl mx-auto space-y-6">
        <SectionHeader
          eyebrow="Proyectos"
          title="Trabajo reciente"
          subtitle="Selección de proyectos con foco en negocio, performance y experiencia de usuario."
        />
        <div className="grid md:grid-cols-2 gap-6">
          {projects.slice(0, 4).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          {!projects.length && <p className="text-slate-500 dark:text-slate-400">Carga dinámica pendiente de datos.</p>}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
