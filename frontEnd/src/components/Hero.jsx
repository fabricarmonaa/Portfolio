import { Link } from 'react-router-dom';

const badges = [
  'Full Stack Developer Jr',
  'React · Node.js · MySQL',
  'Disponible para remoto + onsite'
];

const Hero = () => (
  <section className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
    <div className="space-y-6">
      <p className="uppercase tracking-[0.25em] text-xs text-slate-500 dark:text-slate-400">Fabricio Carmona · Portfolio</p>
      <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
        Diseño y ejecuto productos digitales
        <span className="block gradient-text">listos para producción.</span>
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-300">
        Combino arquitectura ligera en Node.js, interfaces modernas en React y bases de datos MySQL optimizadas para entregar experiencias
        limpias, seguras y con impacto de negocio. Trabajo con stakeholders para convertir ideas en MVPs reales y escalables.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link to="/projects" className="btn-primary">
          Ver proyectos destacados
        </Link>
        <Link to="/contact" className="btn-secondary">
          Coordinemos una reunión
        </Link>
      </div>
      <div className="flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
        {badges.map((badge) => (
          <span key={badge} className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            {badge}
          </span>
        ))}
      </div>
    </div>
    <div className="relative">
      <div className="section-card p-0 overflow-hidden shadow-2xl">
        <div className="h-48 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80')" }}></div>
        <div className="p-8 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Ubicación</p>
              <h3 className="text-xl font-semibold">Buenos Aires, Argentina</h3>
            </div>
            <span className="px-3 py-1 rounded-full text-xs bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
              Disponible
            </span>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Experto en transformar requerimientos en entregables claros: APIs REST seguras, componentes accesibles, flujos de datos confiables y
            documentación lista para onboarding.
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[{ label: 'Frontend', detail: 'Vite · Tailwind · UI accesible' }, { label: 'Backend', detail: 'Node nativo · CQRS · MySQL' }, { label: 'Calidad', detail: 'Pruebas, validaciones y seguridad' }, { label: 'Workflow', detail: 'DDD, releases frecuentes' }].map((item) => (
              <div key={item.label} className="p-3 rounded-xl bg-slate-100/70 dark:bg-slate-800/60">
                <p className="font-semibold">{item.label}</p>
                <p className="text-slate-600 dark:text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute -z-10 inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-transparent blur-3xl"></div>
    </div>
  </section>
);

export default Hero;
