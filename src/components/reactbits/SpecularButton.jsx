export function SpecularButton({ children, onClick, disabled, className = '' }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`group relative inline-flex items-center gap-1.5 overflow-hidden rounded-lg bg-amber-400 px-4 py-1.5 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.3)] transition-all hover:bg-amber-300 active:scale-[0.98] disabled:opacity-40 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-1">{children}</span>
    </button>
  );
}
