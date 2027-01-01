import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export function AnimatedList({ items, selectedIndex, completedIds, onSelect }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowDown' && selectedIndex < items.length - 1) {
        e.preventDefault();
        onSelect(selectedIndex + 1);
      } else if (e.key === 'ArrowUp' && selectedIndex > 0) {
        e.preventDefault();
        onSelect(selectedIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, items.length, onSelect]);

  return (
    <ul className="space-y-0.5" role="listbox" aria-label="Topic Roadmap">
      {items.map((item, idx) => {
        const active = idx === selectedIndex;
        const done = completedIds.includes(item.id);
        return (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.18, delay: idx * 0.015 }}
          >
            <button
              role="option"
              aria-selected={active}
              onClick={() => onSelect(idx)}
              className={`relative flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-amber-500 ${
                active ? 'font-medium text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="roadmap-active-bg"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  className="absolute inset-0 rounded-lg bg-white/[0.08] ring-1 ring-amber-400/30"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5 truncate">
                {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />}
                <span className="truncate">{item.title}</span>
              </span>
              <span
                className={`relative z-10 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                  item.priority === 'Very High'
                    ? 'bg-red-500/15 text-red-300'
                    : 'bg-amber-500/15 text-amber-300'
                }`}
              >
                {item.priority === 'Very High' ? 'VH' : 'H'}
              </span>
            </button>
          </motion.li>
        );
      })}
    </ul>
  );
}
