import { Clock, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { AccordionGallery } from './reactbits/AccordionGallery';
import { BounceCards } from './reactbits/BounceCards';
import { SpotlightCard } from './reactbits/SpotlightCard';
import {
  EXAM_PATTERN,
  FINAL_MEMORY_LIST,
  REVISION_PRIORITY_LIST,
  TWO_HOUR_REVISION_PLAN,
} from '../data/sourceManifest';

export function RevisionView({ units, mistakes, onJumpUnit, onOpenManifest }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1 pb-4">
      <div>
        <p className="mb-1 text-xs font-medium text-zinc-400">
          Visual Accordion Gallery (Hover to expand · Click to jump to unit)
        </p>
        <AccordionGallery items={units} onSelect={(idx) => onJumpUnit(idx)} />
      </div>

      <div>
        <p className="mb-1 text-xs font-medium text-zinc-400">
          Very-High Priority Exam Deck (Bounce Cards · Click to jump)
        </p>
        <BounceCards
          items={units.filter((x) => x.priority === 'Very High')}
          onSelect={(unit) => {
            const idx = units.findIndex((x) => x.id === unit.id);
            if (idx !== -1) onJumpUnit(idx);
          }}
        />
      </div>

      {/* 2-Hour Schedule & 13-Topic Priorities */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <SpotlightCard>
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-amber-300">
              <Clock className="h-4 w-4" /> Two-Hour Revision Plan (8 Intervals)
            </h3>
            <span className="text-[11px] text-zinc-400">Click interval to study</span>
          </div>
          <div className="space-y-1.5">
            {TWO_HOUR_REVISION_PLAN.map((slot) => (
              <button
                key={slot.interval}
                onClick={() => onJumpUnit(units.findIndex((u) => u.id === slot.unitId), 'full')}
                className="flex w-full items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-left text-xs ring-1 ring-white/[0.05] hover:bg-white/[0.08]"
              >
                <span className="font-mono font-semibold text-emerald-300 tabular-nums">{slot.interval}</span>
                <span className="flex-1 text-zinc-200">{slot.focus}</span>
                <span className="text-[11px] text-zinc-400">Unit {slot.unitId} →</span>
              </button>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-emerald-300">
            <Star className="h-4 w-4" /> Most Important Topics for Revision ({REVISION_PRIORITY_LIST.length})
          </h3>
          <div className="max-h-56 space-y-1 overflow-y-auto pr-1">
            {REVISION_PRIORITY_LIST.map((item) => (
              <button
                key={item.topic}
                onClick={() => onJumpUnit(units.findIndex((u) => u.id === item.unitId), 'full')}
                className="flex w-full items-center justify-between gap-2 rounded-md bg-white/[0.02] px-2.5 py-1 text-left text-xs hover:bg-white/[0.06]"
              >
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                    item.priority === 'Very high'
                      ? 'bg-amber-400/20 text-amber-300'
                      : 'bg-sky-500/15 text-sky-300'
                  }`}
                >
                  {item.priority}
                </span>
                <span className="flex-1 text-zinc-200">{item.topic}</span>
                <span className="text-[10px] text-zinc-500">U{item.unitId}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 rounded bg-amber-400/10 px-2.5 py-1.5 text-[11px] text-amber-200">
            Disclaimer: This is a study priority based on the available PYQ and syllabus. It cannot predict the next paper.
          </p>
        </SpotlightCard>
      </div>

      {/* Final Memory List, Mistakes, Answer Writing */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <SpotlightCard>
          <h3 className="mb-2 text-sm font-semibold text-zinc-100">Final Memory List (7 Frameworks)</h3>
          <ul className="space-y-1.5 text-xs text-zinc-300">
            {FINAL_MEMORY_LIST.map((f) => (
              <li key={f.key}>
                <button
                  onClick={() => onJumpUnit(units.findIndex((u) => u.id === f.unitId), 'full')}
                  className="text-left hover:underline"
                >
                  <b className="text-amber-300">{f.key}:</b> {f.expansion}
                </button>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        <SpotlightCard>
          <h3 className="mb-2 text-sm font-semibold text-zinc-200">
            Weak Concepts &amp; Mistakes ({mistakes.length})
          </h3>
          {mistakes.length ? (
            <ul className="space-y-1.5 text-xs text-zinc-300">
              {mistakes.map((m) => (
                <li key={m.unitId}>
                  • {m.q} → <strong className="text-emerald-300">{m.correct}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-zinc-500">No mistakes logged yet. Attempt checks or Mock Test to track weak items.</p>
          )}
        </SpotlightCard>

        <SpotlightCard>
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-amber-400">
              <Sparkles className="h-4 w-4" /> 70/70 Exam Strategy
            </h3>
            <button
              onClick={onOpenManifest}
              className="inline-flex items-center gap-1 rounded bg-white/[0.06] px-2 py-0.5 text-[11px] text-emerald-300 hover:bg-white/[0.12]"
            >
              <ShieldCheck className="h-3 w-3" /> Coverage
            </button>
          </div>
          <ul className="space-y-1 text-xs text-zinc-300">
            {EXAM_PATTERN.answerGuide.map((g) => (
              <li key={g.marks}>
                • <b>{g.marks}:</b> {g.rule}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-zinc-400">
            Best strategy: Master the 5 actual Group C (2025) answers first, then Group B &amp; 1M definitions, then remaining syllabus.
          </p>
        </SpotlightCard>
      </div>
    </div>
  );
}
