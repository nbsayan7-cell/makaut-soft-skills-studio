import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

function DockItem({ item, mouseX, isActive, onClick }) {
  const ref = useRef(null);
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [36, 48, 36]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 200, damping: 15 });
  const Icon = item.icon;

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      style={{ width, height: width }}
      title={item.label}
      aria-label={item.label}
      className={`group relative flex items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${
        isActive
          ? 'bg-amber-400 text-zinc-950 shadow-[0_0_18px_rgba(245,158,11,0.4)]'
          : 'bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12] hover:text-white'
      }`}
    >
      <Icon className="h-4 w-4" />
      <span className="pointer-events-none absolute -bottom-8 z-40 whitespace-nowrap rounded-md bg-zinc-900 px-2 py-0.5 text-[11px] font-medium text-zinc-100 opacity-0 ring-1 ring-white/10 transition-opacity group-hover:opacity-100">
        {item.label}
      </span>
    </motion.button>
  );
}

export function Dock({ items, activeId, onChange }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="inline-flex h-12 items-end gap-2 rounded-2xl bg-white/[0.04] px-3 pb-1.5 ring-1 ring-white/[0.08] backdrop-blur-xl"
    >
      {items.map((item) => (
        <DockItem
          key={item.id}
          item={item}
          mouseX={mouseX}
          isActive={item.id === activeId}
          onClick={() => onChange(item.id)}
        />
      ))}
    </div>
  );
}
