import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Carousel({ items, index, onChange, renderItem }) {
  const prev = () => onChange((index - 1 + items.length) % items.length);
  const next = () => onChange((index + 1) % items.length);

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between">
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="h-full overflow-y-auto pr-1"
          >
            {renderItem(items[index], index)}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-2 flex items-center justify-between pt-2 pr-16">
        <button
          onClick={prev}
          className="inline-flex items-center gap-1 rounded-lg bg-white/[0.05] px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Prev
        </button>

        <div className="flex items-center gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => onChange(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-5 bg-amber-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-300"
        >
          Next <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
