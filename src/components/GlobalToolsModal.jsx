import { useEffect, useMemo, useState } from 'react';
import { Search, X, ExternalLink, BookOpen, ShieldCheck, FileText, Image as ImageIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { UNITS } from '../data/units';
import { FULL_STUDY } from '../data/fullStudy';
import { PYQ_BANK } from '../data/pyqBank';
import {
  COMMONS_WEB_VISUALS,
  COVERAGE_MANIFEST,
  SHARED_CONVERSATION_URL,
  SOURCE_PDFS,
  SOURCE_WEB_REFERENCES,
} from '../data/sourceManifest';

function stripHtml(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

export function GlobalToolsModal({ open, initialTab = 'search', onClose, onJumpLesson, onJumpPyq }) {
  const [tab, setTab] = useState(initialTab);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { lessons: [], pyqs: [] };

    const lessons = [];
    for (const u of UNITS) {
      const sections = FULL_STUDY[u.id] || [];
      sections.forEach((sec, idx) => {
        const plain = stripHtml(sec.html);
        if (
          u.title.toLowerCase().includes(q) ||
          sec.title.toLowerCase().includes(q) ||
          plain.toLowerCase().includes(q)
        ) {
          const hitPos = plain.toLowerCase().indexOf(q);
          const snippetStart = Math.max(0, hitPos - 40);
          const snippet = (hitPos >= 0 ? plain.slice(snippetStart, snippetStart + 140) : plain.slice(0, 140)) + '...';
          lessons.push({ unitId: u.id, unitTitle: u.title, sectionIdx: idx, sectionTitle: sec.title, snippet });
        }
      });
    }

    const pyqs = PYQ_BANK.filter(
      (p) =>
        p.question.toLowerCase().includes(q) ||
        stripHtml(p.answerHtml).toLowerCase().includes(q) ||
        p.provenance.toLowerCase().includes(q)
    ).slice(0, 20);

    return { lessons: lessons.slice(0, 20), pyqs };
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-zinc-950 ring-1 ring-white/15 shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
              <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.08]">
                <button
                  onClick={() => setTab('search')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                    tab === 'search' ? 'bg-amber-400 text-zinc-950' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <Search className="h-3.5 w-3.5" /> Global Syllabus &amp; PYQ Search
                </button>
                <button
                  onClick={() => setTab('manifest')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                    tab === 'manifest' ? 'bg-emerald-400 text-zinc-950' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" /> Source Coverage &amp; Visual Attributions
                </button>
              </div>
              <button
                aria-label="Close modal"
                onClick={onClose}
                className="rounded-lg bg-white/[0.06] p-1.5 text-zinc-300 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="min-h-0 flex-1 overflow-y-auto p-4">
              {tab === 'search' && (
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                    <input
                      id="global-search-input"
                      name="global-search-input"
                      autoFocus
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search any concept, formula, C code, PYQ, or keyword (e.g., SWOT, Petrides, Internship, 30 days)..."
                      className="w-full rounded-xl bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-zinc-100 ring-1 ring-white/10 placeholder:text-zinc-500 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  {!query.trim() && (
                    <div className="rounded-xl bg-white/[0.02] p-4 text-xs text-zinc-400 ring-1 ring-white/[0.06]">
                      Try searching across all 12 full unit lessons and all 50 PYQ / practice items:
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {['SWOT', 'Edward de Bono', '30 beginner C', 'Eisenhower', 'Petrides', 'Thomas–Kilmann', 'int marks = 75', 'HM-HU501', 'smart'].map((chip) => (
                          <button
                            key={chip}
                            onClick={() => setQuery(chip)}
                            className="rounded-md bg-white/[0.06] px-2.5 py-1 text-zinc-200 hover:bg-amber-400 hover:text-zinc-950"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {query.trim() && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                          <BookOpen className="h-3.5 w-3.5" /> Full Lesson Sections ({searchResults.lessons.length})
                        </h3>
                        <div className="space-y-2">
                          {searchResults.lessons.map((hit) => (
                            <button
                              key={`${hit.unitId}-${hit.sectionIdx}`}
                              onClick={() => {
                                onJumpLesson(hit.unitId, hit.sectionIdx);
                                onClose();
                              }}
                              className="w-full rounded-xl bg-white/[0.03] p-3 text-left ring-1 ring-white/[0.07] hover:bg-white/[0.07]"
                            >
                              <div className="flex items-center justify-between text-xs font-semibold text-zinc-100">
                                <span>{hit.unitTitle} · {hit.sectionTitle}</span>
                                <span className="text-amber-300">Open Section →</span>
                              </div>
                              <p className="mt-1 text-xs text-zinc-400">{hit.snippet}</p>
                            </button>
                          ))}
                          {searchResults.lessons.length === 0 && (
                            <p className="text-xs text-zinc-500">No matching lesson sections.</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                          <FileText className="h-3.5 w-3.5" /> PYQ &amp; Practice Bank ({searchResults.pyqs.length})
                        </h3>
                        <div className="space-y-2">
                          {searchResults.pyqs.map((p) => (
                            <button
                              key={p.id}
                              onClick={() => {
                                onJumpPyq(p.unitId);
                                onClose();
                              }}
                              className="w-full rounded-xl bg-white/[0.03] p-3 text-left ring-1 ring-white/[0.07] hover:bg-white/[0.07]"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-emerald-300">{p.provenance} · {p.qNum} ({p.marks}M)</span>
                                <span className="text-zinc-400">Open in PYQ Bank →</span>
                              </div>
                              <p className="mt-1 text-xs text-zinc-200">{p.question}</p>
                            </button>
                          ))}
                          {searchResults.pyqs.length === 0 && (
                            <p className="text-xs text-zinc-500">No matching PYQ entries.</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {tab === 'manifest' && (
                <div className="space-y-5 text-xs text-zinc-300">
                  <div className="rounded-xl bg-white/[0.03] p-3.5 ring-1 ring-white/[0.08]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-zinc-100">Source Provenance &amp; Exam Papers</h3>
                      <a
                        href={SHARED_CONVERSATION_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-amber-400/15 px-2.5 py-1 text-xs font-medium text-amber-300 hover:bg-amber-400/25"
                      >
                        Shared Guide Source <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {SOURCE_PDFS.map((pdf) => (
                        <div key={pdf.id} className="rounded-lg bg-black/30 p-2.5 ring-1 ring-white/[0.06]">
                          <p className="font-semibold text-emerald-300">{pdf.paperCode} ({pdf.year}) · UPID {pdf.upid}</p>
                          <p className="mt-0.5 text-zinc-200">{pdf.subject}</p>
                          <p className="mt-1 text-[11px] text-zinc-400">{pdf.relevance}</p>
                          <p className="mt-1 font-mono text-[10px] text-zinc-500">{pdf.fileName}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verified Commons Visuals */}
                  <div className="rounded-xl bg-white/[0.03] p-3.5 ring-1 ring-white/[0.08]">
                    <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-zinc-100">
                      <ImageIcon className="h-4 w-4 text-emerald-400" /> Verified Open-Licensed Web Diagrams ({Object.keys(COMMONS_WEB_VISUALS).length} Bundled)
                    </h3>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {Object.entries(COMMONS_WEB_VISUALS).map(([uid, v]) => (
                        <div key={uid} className="rounded-lg bg-black/30 p-2.5 ring-1 ring-white/[0.06]">
                          <p className="font-semibold text-zinc-100">Unit {uid}: {v.title}</p>
                          <p className="mt-0.5 text-[11px] text-zinc-400">
                            Author: {v.author} · License:{' '}
                            <a href={v.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline">
                              {v.license}
                            </a>
                          </p>
                          <a
                            href={v.commonsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1 text-[11px] text-amber-300 hover:underline"
                          >
                            Wikimedia Commons Source <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Original 7 ChatGPT External Visual References & Unavailable Disclosures */}
                  <div className="rounded-xl bg-white/[0.03] p-3.5 ring-1 ring-white/[0.08]">
                    <h3 className="mb-2 text-sm font-semibold text-zinc-100">
                      Original Guide Outbound Visual References (7 Links + Unavailable Inline Asset Disclosures)
                    </h3>
                    <div className="space-y-2">
                      {SOURCE_WEB_REFERENCES.map((r) => (
                        <div key={r.id} className="rounded-lg bg-black/30 p-2.5 ring-1 ring-white/[0.06]">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold text-zinc-200">{r.section}</span>
                            <a
                              href={r.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-emerald-300 hover:underline"
                            >
                              {r.label} <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                          <p className="mt-1 text-[11px] text-zinc-400">
                            Inline placeholder: “{r.placeholderLabel}” — {r.placeholderStatus}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Coverage Manifest Table */}
                  <div className="rounded-xl bg-white/[0.03] p-3.5 ring-1 ring-white/[0.08]">
                    <h3 className="mb-2 text-sm font-semibold text-zinc-100">
                      Source-to-Page Coverage Manifest ({COVERAGE_MANIFEST.length} Spans Verified)
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-[11px]">
                        <thead>
                          <tr className="border-b border-white/10 text-emerald-300">
                            <th className="py-1.5 pr-3">ID</th>
                            <th className="py-1.5 pr-3">Source Span</th>
                            <th className="py-1.5 pr-3">Rendered Destination</th>
                            <th className="py-1.5">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {COVERAGE_MANIFEST.map((m) => (
                            <tr key={m.id} className="border-b border-white/[0.05]">
                              <td className="py-1.5 pr-3 font-mono text-amber-300">{m.id}</td>
                              <td className="py-1.5 pr-3 text-zinc-200">{m.sourceSection}</td>
                              <td className="py-1.5 pr-3 text-zinc-400">{m.targetView}</td>
                              <td className="py-1.5">
                                <button
                                  onClick={() => {
                                    onJumpLesson(m.unitId, 0);
                                    onClose();
                                  }}
                                  className="rounded bg-white/[0.06] px-2 py-0.5 text-zinc-200 hover:bg-amber-400 hover:text-zinc-950"
                                >
                                  Unit {m.unitId}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
