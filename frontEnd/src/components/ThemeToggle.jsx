const ThemeToggle = ({ theme, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="p-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 shadow-sm"
  >
    <span className="sr-only">Cambiar tema</span>
    {theme === 'dark' ? (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path d="M17.293 13.293a8 8 0 01-10.586-10.586A8.002 8.002 0 0010 18a7.965 7.965 0 004.472-1.364 8.05 8.05 0 01-1.179-.704z" />
      </svg>
    ) : (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4.22 2.03a1 1 0 011.415 1.415l-.708.707a1 1 0 01-1.414-1.414l.707-.708zM17 9a1 1 0 100 2h-1a1 1 0 100-2h1zm-2.365 5.657a1 1 0 10-1.414 1.415l.707.707a1 1 0 001.415-1.414l-.708-.708zM10 15a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 4.05a1 1 0 010 1.414l-.707.707A1 1 0 112.929 4.05l.707-.707A1 1 0 015.05 4.05zM4 9a1 1 0 100 2H3a1 1 0 100-2h1zm1.757 5.657l-.708.708a1 1 0 001.415 1.414l.707-.707a1 1 0 00-1.414-1.415z" />
      </svg>
    )}
  </button>
);

export default ThemeToggle;
