export function DotGridBg() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070709]">
      {/* Subtle ReactBits-inspired ambient aurora glow */}
      <div
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.35), transparent 70%)' }}
      />
      <div
        className="absolute -bottom-40 right-1/4 h-[480px] w-[480px] rounded-full opacity-15 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.3), transparent 70%)' }}
      />
      {/* Crisp subtle dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
    </div>
  );
}
