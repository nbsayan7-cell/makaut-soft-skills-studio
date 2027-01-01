import { useRef, useState } from 'react';

export function HoloCard({ children, className = '' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden rounded-xl bg-white/[0.03] p-5 ring-1 ring-white/[0.08] backdrop-blur-md ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 0.28 : 0,
          background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(245,158,11,0.35), rgba(16,185,129,0.22) 35%, rgba(56,189,248,0.18) 60%, transparent 80%)`,
          mixBlendMode: 'screen',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
