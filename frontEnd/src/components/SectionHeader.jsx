const SectionHeader = ({ eyebrow, title, subtitle, align = 'left' }) => (
  <div className={`space-y-2 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : ''}`}>
    {eyebrow && <p className="text-sm uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">{eyebrow}</p>}
    <h2 className="text-3xl font-bold">{title}</h2>
    {subtitle && <p className="text-slate-600 dark:text-slate-300 text-lg">{subtitle}</p>}
  </div>
);

export default SectionHeader;
