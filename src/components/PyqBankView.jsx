import { useMemo, useState } from 'react';
import { Search, ExternalLink, Filter } from 'lucide-react';
import { PYQ_BANK } from '../data/pyqBank';
import { UNITS } from '../data/units';
import { EXAM_PATTERN } from '../data/sourceManifest';
import { SpotlightCard } from './reactbits/SpotlightCard';

const PAPER_FILTERS = [
  { id: 'all', label: 'All Questions (50)' },
  { id: '2025 OE-EC506A', label: '2025 OE-EC506A (22)' },
  { id: '2026 HM-HU501 (Different Subject)', label: '2026 HM-HU501 Overlap (3)' },
  { id: 'Authored Practice', label: 'Authored Practice (25)' },
];

const MARK_FILTERS = [
  { id: 'all', label: 'All Marks' },
  { id: '1', label: '1 Mark' },
  { id: '5', label: '5 Marks' },
  { id: '15', label: '15 Marks (7+8 / 5+5+5)' },
];

export function PyqBankView({ initialUnitId = 'all', onJumpToUnit }) {
  const [paperFilter, setPaperFilter] = useState('all');
  const [markFilter, setMarkFilter] = useState('all');
  const [unitFilter, setUnitFilter] = useState(initialUnitId === 'all' ? 'all' : String(initialUnitId));
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState({ '2025-GC-09': true });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PYQ_BANK.filter((item) => {
      if (paperFilter !== 'all' && item.paper !== paperFilter) return false;
      if (markFilter !== 'all' && String(item.marks) !== markFilter) return false;
      if (unitFilter !== 'all' && String(item.unitId) !== unitFilter) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answerHtml.toLowerCase().includes(q) ||
        item.provenance.toLowerCase().includes(q) ||
        item.qNum.toLowerCase().includes(q)
      );
    });
  }, [paperFilter, markFilter, unitFilter, query]);

  const toggleOpen = (id) => setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
      {/* Exam Pattern Header */}
      <div className="rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/[0.08]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-zinc-100">
              Complete PYQ &amp; Exam Practice Bank ({filtered.length} / {PYQ_BANK.length})
            </h2>
            <p className="text-xs text-zinc-400">
              OE-EC506A (2025): {EXAM_PATTERN.totalMarks} marks, {EXAM_PATTERN.durationHours} hours · Group A 10×1M · Group B 3×5M · Group C 3×15M (5+5+5 / 7+8)
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {EXAM_PATTERN.keywordsToUnderline.map((kw) => (
              <span key={kw} className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-emerald-300 ring-1 ring-emerald-500/20">
                <u>{kw}</u>
              </span>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="mt-3 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {PAPER_FILTERS.map((pf) => (
              <button
                key={pf.id}
                onClick={() => setPaperFilter(pf.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  paperFilter === pf.id
                    ? 'bg-amber-400 text-zinc-950'
                    : 'bg-white/[0.05] text-zinc-300 hover:bg-white/[0.1]'
                }`}
              >
                {pf.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-lg bg-white/[0.04] px-2 py-1 ring-1 ring-white/[0.08]">
              <Filter className="h-3.5 w-3.5 text-zinc-400" />
              <select
                id="pyq-mark-filter"
                name="pyq-mark-filter"
                aria-label="Filter by marks"
                value={markFilter}
                onChange={(e) => setMarkFilter(e.target.value)}
                className="bg-transparent text-xs text-zinc-200 outline-none"
              >
                {MARK_FILTERS.map((m) => (
                  <option key={m.id} value={m.id} className="bg-zinc-900">
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <select
              id="pyq-unit-filter"
              name="pyq-unit-filter"
              aria-label="Filter by unit"
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
              className="rounded-lg bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200 ring-1 ring-white/[0.08] outline-none"
            >
              <option value="all">All 12 Units</option>
              {UNITS.map((u) => (
                <option key={u.id} value={String(u.id)}>
                  {u.title}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                id="pyq-search-input"
                name="pyq-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search question, keyword, answer..."
                className="w-56 rounded-lg bg-black/40 py-1 pl-8 pr-2.5 text-xs text-zinc-100 ring-1 ring-white/[0.1] placeholder:text-zinc-500 focus:ring-amber-400/50 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-2.5 pb-4">
        {filtered.length === 0 && (
          <div className="rounded-xl bg-white/[0.02] p-6 text-center text-sm text-zinc-400 ring-1 ring-white/[0.06]">
            No questions match those filters. Clear search or switch to All Questions.
          </div>
        )}

        {filtered.map((item) => {
          const isOpen = !!openIds[item.id];
          const isOverlap = item.year === '2026';
          const isPractice = item.year === 'Practice';
          const badgeClass = isOverlap
            ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30'
            : isPractice
              ? 'bg-purple-500/15 text-purple-300 ring-1 ring-purple-500/30'
              : 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30';

          return (
            <SpotlightCard key={item.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${badgeClass}`}>
                    {item.provenance}
                  </span>
                  <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-zinc-300 tabular-nums">
                    {item.group} · {item.qNum}
                  </span>
                  <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 tabular-nums">
                    {item.marks}M
                  </span>
                </div>

                {onJumpToUnit && (
                  <button
                    onClick={() => onJumpToUnit(item.unitId)}
                    className="inline-flex items-center gap-1 rounded-md bg-white/[0.05] px-2 py-1 text-[11px] font-medium text-zinc-300 hover:bg-amber-400 hover:text-zinc-950"
                  >
                    Open Unit {item.unitId} Lesson <ExternalLink className="h-3 w-3" />
                  </button>
                )}
              </div>

              <p className="mt-2 text-sm font-medium text-zinc-100">{item.question}</p>

              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() => toggleOpen(item.id)}
                  className="rounded-lg bg-white/[0.07] px-3 py-1 text-xs font-medium text-zinc-200 hover:bg-white/[0.12]"
                >
                  {isOpen ? 'Hide Solution' : 'Show Full Solution'}
                </button>
              </div>

              {isOpen && (
                <div
                  className="exam-ans mt-2.5 rounded-lg bg-emerald-500/[0.06] p-3 text-sm text-zinc-200 ring-1 ring-emerald-500/20"
                  dangerouslySetInnerHTML={{ __html: item.answerHtml }}
                />
              )}
            </SpotlightCard>
          );
        })}
      </div>
    </div>
  );
}
