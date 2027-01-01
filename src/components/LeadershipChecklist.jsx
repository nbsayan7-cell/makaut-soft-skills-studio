import { useEffect, useState } from 'react';

const CRITERIA = [
  { id: 'communication', label: 'Communication' },
  { id: 'delegation', label: 'Delegation' },
  { id: 'fairness', label: 'Fairness' },
  { id: 'listening', label: 'Listening' },
  { id: 'decisionMaking', label: 'Decision-making' },
];

const KEY = 'makaut_leadership_checklist_v1';

export function LeadershipChecklist() {
  const [scores, setScores] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return { communication: 3, delegation: 3, fairness: 4, listening: 3, decisionMaking: 3 };
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(scores));
    } catch {}
  }, [scores]);

  const total = CRITERIA.reduce((acc, c) => acc + (scores[c.id] || 0), 0);

  return (
    <div className="rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/[0.08]">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-amber-300">
          Interactive Leadership Self-Assessment (1–5 Checklist)
        </span>
        <span className="shrink-0 whitespace-nowrap rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 tabular-nums">
          Total: {total} / 25
        </span>
      </div>
      <div className="space-y-1.5">
        {CRITERIA.map((c) => (
          <div key={c.id} className="flex items-center justify-between gap-2 text-xs">
            <span className="text-zinc-300">{c.label}</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setScores((s) => ({ ...s, [c.id]: n }))}
                  aria-label={`Rate ${c.label} ${n} out of 5`}
                  className={`h-6 w-6 rounded text-[11px] font-semibold tabular-nums transition-colors ${
                    scores[c.id] === n
                      ? 'bg-amber-400 text-zinc-950'
                      : 'bg-white/[0.05] text-zinc-400 hover:bg-white/[0.1]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
