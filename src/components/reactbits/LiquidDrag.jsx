import { motion } from 'framer-motion';
import { GripVertical } from 'lucide-react';

export function LiquidDrag({ title, subtitle }) {
  return (
    <motion.div
      drag
      dragMomentum={true}
      dragElastic={0.35}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
      whileDrag={{ scale: 1.05, rotate: 1 }}
      whileHover={{ scale: 1.02 }}
      className="fixed bottom-4 left-4 z-30 hidden cursor-grab items-center gap-2 rounded-2xl bg-zinc-900/90 px-3.5 py-2 ring-1 ring-amber-400/30 backdrop-blur-xl active:cursor-grabbing lg:flex"
      title="Liquid Drag: drag this quick-formula pill anywhere"
    >
      <GripVertical className="h-3.5 w-3.5 text-amber-400" />
      <div className="text-left">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">Quick Recall · Drag Me</p>
        <p className="max-w-[210px] truncate text-xs font-medium text-zinc-100">{title}</p>
        {subtitle && <p className="max-w-[210px] truncate text-[10px] text-zinc-400">{subtitle}</p>}
      </div>
    </motion.div>
  );
}
