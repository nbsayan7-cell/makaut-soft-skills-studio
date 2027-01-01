import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export function BubbleMenu({ items }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <div className="flex flex-col items-end gap-2">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.5, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.5, y: 10 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24, delay: idx * 0.04 }}
                  onClick={() => { item.onClick(); setOpen(false); }}
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-900/95 px-3.5 py-2 text-xs font-medium text-zinc-100 ring-1 ring-white/15 backdrop-blur-xl hover:bg-amber-400 hover:text-zinc-950"
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {item.label}
                </motion.button>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle quick bubble menu"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.35)] hover:bg-amber-300"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </motion.button>
    </div>
  );
}
