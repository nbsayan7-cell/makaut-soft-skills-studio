export function ElasticSlider({ value, min = 0.75, max = 2, step = 0.25, onChange }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex items-center gap-2">
      <div className="relative flex w-24 items-center">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-amber-400 transition-all duration-150" style={{ width: `${pct}%` }} />
        </div>
        <input
          id="tts-speed"
          name="tts-speed"
          type="range"
          aria-label="Speech speed"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
      <span className="w-9 text-xs font-medium tabular-nums text-amber-300">{value}x</span>
    </div>
  );
}
