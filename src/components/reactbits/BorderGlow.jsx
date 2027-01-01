import { useRef, useState } from 'react';

export function BorderGlow({ children, className = '', glowColor = 'rgba(245, 158, 11, 0.55)' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: -200, y: -200 });

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: -200, y: -200 })}
      className={`relative rounded-xl p-[1px] ${className}`}
      style={{
        background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, ${glowColor}, rgba(255,255,255,0.06) 65%)`,
      }}
    >
      <div className="h-full w-full rounded-[11px] bg-[#0c0c0f]/95 backdrop-blur-md">
        {children}
      </div>
    </div>
  );
}
