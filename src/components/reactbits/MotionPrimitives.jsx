import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function BlurText({ text, className = '' }) {
  return (
    <motion.span
      key={text}
      initial={{ filter: 'blur(6px)', opacity: 0, y: 4 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`inline-block ${className}`}
    >
      {text}
    </motion.span>
  );
}

export function CountUp({ to, suffix = '' }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.ceil(to / 18));
    const timer = setInterval(() => {
      start += step;
      if (start >= to) {
        setVal(to);
        clearInterval(timer);
      } else {
        setVal(start);
      }
    }, 18);
    return () => clearInterval(timer);
  }, [to]);
  return <span className="tabular-nums">{val}{suffix}</span>;
}

export function TiltedCard({ children, className = '' }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1 });

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 8, scale: 1.015 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, scale: 1 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale})`,
        transition: 'transform 0.18s ease-out',
      }}
      className={className}
    >
      {children}
    </div>
  );
}

export function FlipCard({ front, back }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <TiltedCard className="w-full">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className="group relative flex min-h-[150px] w-full flex-col items-center justify-center rounded-xl bg-white/[0.03] p-5 text-center ring-1 ring-white/[0.08] backdrop-blur-md transition-all hover:bg-white/[0.05] hover:ring-amber-400/40 focus-visible:outline-2 focus-visible:outline-amber-500"
      >
        <motion.div
          key={flipped ? 'back' : 'front'}
          initial={{ rotateX: 90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.22 }}
          className="w-full"
        >
          {!flipped ? (
            <div>
              <p className="text-base font-semibold text-zinc-100">{front}</p>
              <p className="mt-2 text-xs text-zinc-500">Click or press Enter to flip</p>
            </div>
          ) : (
            <div className="whitespace-pre-line text-sm font-medium text-emerald-300">{back}</div>
          )}
        </motion.div>
      </button>
    </TiltedCard>
  );
}
