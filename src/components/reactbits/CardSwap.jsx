import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';

export function CardSwap({ cards }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const next = () => { setFlipped(false); setIdx((i) => (i + 1) % cards.length); };
  const prev = () => { setFlipped(false); setIdx((i) => (i - 1 + cards.length) % cards.length); };

  const current = cards[idx];
  const next1 = cards[(idx + 1) % cards.length];
  const next2 = cards[(idx + 2) % cards.length];

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <div className="relative h-56 w-full max-w-lg">
        {/* Stacked background cards */}
        <div className="pointer-events-none absolute inset-x-6 top-4 h-48 rounded-2xl bg-white/[0.02] ring-1 ring-white/[0.05] translate-y-3 scale-[0.94]" />
        <div className="pointer-events-none absolute inset-x-3 top-2 h-48 rounded-2xl bg-white/[0.03] ring-1 ring-white/[0.07] translate-y-1.5 scale-[0.97]" />

        <AnimatePresence mode="popLayout">
          <motion.div
            key={current.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.45}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60 || info.offset.x > 60) next();
            }}
            initial={{ scale: 0.94, y: 12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ x: 180, opacity: 0, rotate: 6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={() => setFlipped((f) => !f)}
            className="relative flex h-48 w-full cursor-grab flex-col items-center justify-center rounded-2xl bg-zinc-900/90 p-6 text-center ring-1 ring-amber-400/25 backdrop-blur-xl active:cursor-grabbing"
          >
            <span className="mb-2 text-[11px] font-medium uppercase tracking-wider text-amber-400">
              {current.title} · {idx + 1}/{cards.length}
            </span>
            {!flipped ? (
              <p className="text-base font-semibold text-zinc-100">{current.flashcard.front}</p>
            ) : (
              <p className="whitespace-pre-line text-sm font-medium text-emerald-300">{current.flashcard.back}</p>
            )}
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] text-zinc-500">
              <RotateCw className="h-3 w-3" /> Click to flip · Drag left/right to swap
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <button onClick={prev} className="rounded-lg bg-white/[0.05] p-2 text-zinc-300 hover:bg-white/10" aria-label="Previous card">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-xs text-zinc-400">Up next: {next1.title.split(':')[0]} · {next2.title.split(':')[0]}</span>
        <button onClick={next} className="rounded-lg bg-amber-400 p-2 text-zinc-950 hover:bg-amber-300" aria-label="Next card">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
