export function DotGridBg() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070709]">
      {/* Subtle warm ambient radial glow */}
      <div
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.32), transparent 70%)' }}
      />
      <div
        className="absolute -bottom-40 right-1/4 h-[480px] w-[480px] rounded-full opacity-15 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.28), transparent 70%)' }}
      />
      {/* Crisp dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      {/* Tactile film-grain / paper texture overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.04]" aria-hidden="true">
        <filter id="grainFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grainFilter)" />
      </svg>
    </div>
  );
}
