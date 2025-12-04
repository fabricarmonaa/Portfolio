const Footer = () => (
  <footer className="border-t border-slate-200 dark:border-slate-800 py-8 px-4 md:px-8 lg:px-12 bg-white/60 dark:bg-slate-900/70">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
      <p>© {new Date().getFullYear()} Portfolio profesional. Construido con React y Node.</p>
      <div className="flex items-center gap-4">
        <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-primary dark:hover:text-accent">
          GitHub
        </a>
        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary dark:hover:text-accent">
          LinkedIn
        </a>
        <a href="mailto:contacto@example.com" className="hover:text-primary dark:hover:text-accent">
          contacto@example.com
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
