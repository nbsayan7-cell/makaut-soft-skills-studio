import { motion } from 'framer-motion';

export function Stepper({ steps, currentStep, onStepClick }) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const active = currentStep === stepNum;
        const passed = currentStep > stepNum;
        return (
          <button
            key={label}
            onClick={() => onStepClick(stepNum)}
            className={`relative rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
              active
                ? 'text-zinc-950'
                : passed
                ? 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                : 'bg-white/[0.04] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {active && (
              <motion.span
                layoutId="stepper-active-pill"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                className="absolute inset-0 rounded-md bg-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.35)]"
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
