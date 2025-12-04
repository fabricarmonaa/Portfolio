const SkillCard = ({ name, type, level }) => (
  <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white/70 dark:bg-slate-800/60 shadow-sm">
    <div className="flex items-center justify-between">
      <p className="font-semibold">{name}</p>
      <span className={`px-3 py-1 rounded-full text-xs ${type === 'tech' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
        {type === 'tech' ? 'Tech' : 'Soft'}
      </span>
    </div>
    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Nivel: {level}</p>
  </div>
);

export default SkillCard;
