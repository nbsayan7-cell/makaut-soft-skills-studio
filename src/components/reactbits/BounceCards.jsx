import { useState } from 'react';
import { motion } from 'framer-motion';

export function BounceCards({ items, onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="flex items-center justify-center overflow-x-auto py-2">
      <div className="flex items-center">
        {items.map((item, idx) => {
          const isHovered = hovered === idx;
          const rot = (idx - Math.floor(items.length / 2)) * 3;
          const shift = hovered === null ? 0 : idx < hovered ? -14 : idx > hovered ? 14 : 0;

          return (
            <motion.button
              key={item.id}
              type="button"
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onSelect?.(item)}
              animate={{
                rotate: isHovered ? 0 : rot,
                x: shift,
                y: isHovered ? -10 : 0,
                scale: isHovered ? 1.08 : 1,
                zIndex: isHovered ? 20 : idx,
              }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="-ml-2 first:ml-0 flex h-28 w-32 shrink-0 flex-col justify-between rounded-xl bg-zinc-900/95 p-2.5 text-left ring-1 ring-white/15 backdrop-blur-md hover:ring-amber-400/60"
            >
              <span className="text-[10px] font-semibold uppercase text-amber-400">Unit {item.id}</span>
              <span className="line-clamp-3 break-words text-[11px] font-medium leading-snug text-zinc-100">{item.flashcard.front}</span>
              <span className="text-[10px] text-emerald-400">{item.priority}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
