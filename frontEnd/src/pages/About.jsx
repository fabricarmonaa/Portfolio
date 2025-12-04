import SectionHeader from '../components/SectionHeader.jsx';

const AboutPage = () => (
  <div className="max-w-5xl mx-auto space-y-10">
    <SectionHeader
      eyebrow="Sobre mí"
      title="Construyo productos que resuelven problemas reales"
      subtitle="Full Stack Developer Jr con foco en Node.js y React. Documentación clara, performance y delivery continuo para equipos pequeños y ágiles."
    />

    <div className="grid md:grid-cols-2 gap-6">
      <div className="section-card p-6 space-y-3">
        <h3 className="text-lg font-semibold">Cómo trabajo</h3>
        <p className="text-slate-600 dark:text-slate-300">
          Me integro rápido a equipos remotos, traduzco objetivos de negocio en historias técnicas y priorizo entregables medibles. Diseño
          endpoints seguros, componentes reusables y pipelines sencillos para que marketing, ventas y producto puedan iterar.
        </p>
        <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1">
          <li>Kickoff con objetivos y riesgos claros.</li>
          <li>Backlog refinado con criterios de aceptación y QA.</li>
          <li>Demos funcionales semanales y documentación ligera.</li>
        </ul>
      </div>

      <div className="section-card p-6 space-y-4">
        <h3 className="text-lg font-semibold">Trayectoria</h3>
        <div className="space-y-3 text-slate-600 dark:text-slate-300">
          <div>
            <p className="font-semibold">Desarrollador Full Stack Jr</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">2023 - Actualidad</p>
            <p>Proyectos end-to-end con React, Node y MySQL: landing pages, dashboards de datos y automatización de reportes.</p>
          </div>
          <div>
            <p className="font-semibold">Freelance & comunidades</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Mentorías y soporte a equipos pequeños</p>
            <p>Implementación de buenas prácticas, control de versiones y handoff con guías técnicas.</p>
          </div>
          <div>
            <p className="font-semibold">Formación continua</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Arquitectura web, patrones y accesibilidad</p>
            <p>DDD, CQRS, testing con Node nativo y UI moderna con Tailwind.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AboutPage;
