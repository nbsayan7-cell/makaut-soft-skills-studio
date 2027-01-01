import { motion } from 'framer-motion';

export function PillNav({ items, activeId, onChange }) {
  return (
    <nav
      aria-label="Study Modes"
      className="flex flex-wrap items-center gap-1 rounded-xl bg-white/[0.03] p-1 ring-1 ring-white/[0.06] backdrop-blur-md"
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`relative flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-amber-500 ${
              isActive ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="pill-nav-indicator"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.35)]"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {Icon && <Icon className="h-3.5 w-3.5" />}
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
