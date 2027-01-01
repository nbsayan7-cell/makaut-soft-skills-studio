import { useEffect, useRef, useState } from 'react';
import {
  BookOpen, Target, Layers, FileText, Zap, ClipboardCheck,
  Volume2, Pause, RotateCcw, Download, ChevronLeft, ChevronRight,
  AlertCircle, Check, Image as ImageIcon, Film, ZoomIn, ZoomOut, Maximize2, X, VolumeX,
  Search, ShieldCheck, Globe, ExternalLink
} from 'lucide-react';
import { playClickSound, playToggleSound, setUiSoundEnabled } from './utils/uiSounds';
import { AnimatePresence, motion } from 'framer-motion';
import { UNITS } from './data/units';
import { FULL_STUDY } from './data/fullStudy';
import { DETAILED_ANSWERS } from './data/detailedAnswers';
import { COMMONS_WEB_VISUALS, SOURCE_WEB_REFERENCES } from './data/sourceManifest';
import { DotGridBg } from './components/reactbits/DotGridBg';
import { SpotlightCard } from './components/reactbits/SpotlightCard';
import { AnimatedList } from './components/reactbits/AnimatedList';
import { BlurText, CountUp, FlipCard, TiltedCard } from './components/reactbits/MotionPrimitives';
import { ShinyText } from './components/reactbits/ShinyText';
import { Dock } from './components/reactbits/Dock';
import { ElasticSlider } from './components/reactbits/ElasticSlider';
import { SpecularButton } from './components/reactbits/SpecularButton';
import { BorderGlow } from './components/reactbits/BorderGlow';
import { CardSwap } from './components/reactbits/CardSwap';
import { LiquidDrag } from './components/reactbits/LiquidDrag';
import { BubbleMenu } from './components/reactbits/BubbleMenu';
import { Carousel } from './components/reactbits/Carousel';
import { Stepper } from './components/reactbits/Stepper';
import { HoloCard } from './components/reactbits/HoloCard';
import { DecryptedText } from './components/reactbits/DecryptedText';
import { MiniVideoPlayer } from './components/MiniVideoPlayer';
import { PyqBankView } from './components/PyqBankView';
import { GlobalToolsModal } from './components/GlobalToolsModal';
import { RevisionView } from './components/RevisionView';
import { LeadershipChecklist } from './components/LeadershipChecklist';

const STORE_KEY = 'makaut_softskills_studio_v1';
const MODES = [
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'practice', label: 'Practice', icon: Target },
  { id: 'recall', label: 'Recall', icon: Layers },
  { id: 'pyq', label: 'PYQ 70/70', icon: FileText },
  { id: 'revision', label: 'Revision', icon: Zap },
  { id: 'mock', label: 'Mock Test', icon: ClipboardCheck },
];
const STEPS = ['1. Visual', '2. Check', '3. Practice', '4. PYQ', '5. Recall', '6. Reinforce', '7. Complete'];

export default function App() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved) {
        const p = JSON.parse(saved);
        const validModes = ['learn', 'practice', 'recall', 'pyq', 'revision', 'mock'];
        return {
          unitIdx: Number.isInteger(p?.unitIdx) && p.unitIdx >= 0 && p.unitIdx < UNITS.length ? p.unitIdx : 0,
          step: Number.isInteger(p?.step) && p.step >= 1 && p.step <= 7 ? p.step : 1,
          mode: validModes.includes(p?.mode) ? p.mode : 'learn',
          depth: p?.depth === 'deep' ? 'deep' : 'fast',
          src: p?.src === 'original' ? 'original' : 'simplified',
          completed: Array.isArray(p?.completed) ? p.completed.filter((id) => Number.isInteger(id)) : [],
          mistakes: Array.isArray(p?.mistakes)
            ? p.mistakes.filter((m) => m && Number.isInteger(m.unitId) && typeof m.q === 'string' && typeof m.correct === 'string')
            : [],
        };
      }
    } catch {}
    return { unitIdx: 0, step: 1, mode: 'learn', depth: 'fast', src: 'simplified', completed: [], mistakes: [] };
  });

  const [speed, setSpeed] = useState('1');
  const [speakingIdx, setSpeakingIdx] = useState(-1);
  const [ttsPaused, setTtsPaused] = useState(false);
  const [checkChoice, setCheckChoice] = useState(null);
  const [revealedIds, setRevealedIds] = useState({});
  const [mockIdx, setMockIdx] = useState(0);
  const [mockAnswers, setMockAnswers] = useState({});
  const [mediaTab, setMediaTab] = useState('image');
  const [studyTab, setStudyTab] = useState('overview');
  const [sectionIdx, setSectionIdx] = useState(0);
  const [qaIdx, setQaIdx] = useState(0);
  const [ansStyle, setAnsStyle] = useState('simple');
  const [imgZoom, setImgZoom] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [toolsModal, setToolsModal] = useState({ open: false, tab: 'search' });
  const [toast, setToast] = useState(null);
  const ttsActiveRef = useRef(false);
  const pendingJumpRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 6500);
  };

  useEffect(() => {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    setCheckChoice(null);
    setRevealedIds({});
    setMediaTab('image');
    setQaIdx(0);
    setImgZoom(1);
    setLightboxOpen(false);
    if (pendingJumpRef.current) {
      setStudyTab(pendingJumpRef.current.tab || 'full');
      setSectionIdx(pendingJumpRef.current.sectionIdx || 0);
      pendingJumpRef.current = null;
    } else {
      setStudyTab('overview');
      setSectionIdx(0);
    }
  }, [state.unitIdx, state.step, state.mode]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setToolsModal({ open: true, tab: 'search' });
        return;
      }
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        return;
      }
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || toolsModal.open || lightboxOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setState((s) => ({ ...s, unitIdx: Math.min(UNITS.length - 1, s.unitIdx + 1), step: 1 }));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setState((s) => ({ ...s, unitIdx: Math.max(0, s.unitIdx - 1), step: 1 }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toolsModal.open, lightboxOpen]);

  const stopTTS = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    ttsActiveRef.current = false;
    setSpeakingIdx(-1);
    setTtsPaused(false);
  };

  const speakFrom = (startIdx) => {
    if (!('speechSynthesis' in window)) {
      showToast('Browser Speech Synthesis is not available in this browser environment.');
      return;
    }
    stopTTS();
    const nodes = Array.from(document.querySelectorAll('[data-tts-idx]'));
    if (!nodes.length) {
      const mainText = document.querySelector('main')?.innerText?.trim();
      if (!mainText) return;
      ttsActiveRef.current = true;
      const utter = new SpeechSynthesisUtterance(mainText.slice(0, 1800));
      utter.rate = parseFloat(speed || '1');
      utter.onend = () => stopTTS();
      window.speechSynthesis.speak(utter);
      return;
    }
    ttsActiveRef.current = true;
    let pos = Math.max(0, Math.min(startIdx, nodes.length - 1));

    const next = () => {
      if (!ttsActiveRef.current || pos >= nodes.length) {
        stopTTS();
        return;
      }
      setSpeakingIdx(pos);
      const utter = new SpeechSynthesisUtterance(nodes[pos].textContent);
      utter.rate = parseFloat(speed || '1');
      utter.onend = () => {
        if (ttsActiveRef.current) {
          pos += 1;
          next();
        }
      };
      window.speechSynthesis.speak(utter);
    };
    next();
  };

  const u = UNITS[state.unitIdx];
  const webVisual = COMMONS_WEB_VISUALS[u.id] || null;
  const unitWebRefs = SOURCE_WEB_REFERENCES.filter((r) => r.unitId === u.id);
  const pct = Math.round((state.completed.length / UNITS.length) * 100);

  const jumpToUnit = (unitId, tab = 'full', secIdx = 0) => {
    const idx = UNITS.findIndex((x) => x.id === unitId);
    if (idx === -1) return;
    stopTTS();
    pendingJumpRef.current = { tab, sectionIdx: secIdx };
    if (state.unitIdx === idx && state.step === 1 && state.mode === 'learn') {
      setStudyTab(tab);
      setSectionIdx(secIdx);
      pendingJumpRef.current = null;
    } else {
      setState((s) => ({ ...s, unitIdx: idx, step: 1, mode: 'learn' }));
    }
  };

  const logMistake = (unit) => {
    setState((s) => {
      if (s.mistakes.some((m) => m.unitId === unit.id)) return s;
      return {
        ...s,
        mistakes: [...s.mistakes, { unitId: unit.id, q: unit.check.q, correct: unit.check.opts[unit.check.ans] }],
      };
    });
  };

  const toggleReveal = (key) => setRevealedIds((r) => ({ ...r, [key]: !r[key] }));

  const renderSentences = (arr) =>
    arr.map((s, i) => (
      <span
        key={i}
        data-tts-idx={i}
        onClick={() => speakFrom(i)}
        className={`cursor-pointer rounded px-0.5 transition-colors hover:bg-amber-500/15 ${
          speakingIdx === i ? 'bg-amber-500/25 text-amber-100' : ''
        }`}
      >
        {s}{' '}
      </span>
    ));

  const downloadScript = () => {
    showToast(
      `Browser Limitation: Web Speech API plays audio directly to speakers and cannot export MP3/WAV offline. Downloading unit-${u.id}-script.txt (overview + full notes) instead.`
    );
    const fullText = (FULL_STUDY[u.id] || [])
      .map((s) => `${s.title}\n${s.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`)
      .join('\n\n');
    const content = `${u.title}\n\n--- Overview ---\n${u.simplified.join('\n')}\n\n--- Full Notes ---\n${fullText}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `unit-${u.id}-script.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden px-3 py-2.5 sm:px-5 lg:h-screen lg:overflow-hidden lg:px-6 lg:py-3">
      <DotGridBg />

      {/* Compact Top Studio Bar */}
      <header className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/[0.03] px-4 py-2.5 ring-1 ring-white/[0.06] backdrop-blur-md">
        <button
          type="button"
          onClick={() => jumpToUnit(1, 'overview', 0)}
          className="flex items-center gap-3 text-left hover:opacity-90"
          title="Return to Unit 1 Overview"
        >
          <span className="rounded-md bg-amber-400/15 px-2 py-0.5 text-xs font-semibold text-amber-300">
            OE-EC506A
          </span>
          <h1 className="text-sm font-semibold tracking-tight sm:text-base">
            <ShinyText text="MAKAUT Soft Skills Studio" speed={4} />
          </h1>
          <span className="hidden text-xs text-zinc-400 xl:inline">
            · <CountUp to={state.completed.length} />/{UNITS.length} Units (<CountUp to={pct} suffix="%" />)
          </span>
        </button>

        <Dock
          items={MODES}
          activeId={state.mode}
          onChange={(mode) => { playClickSound(); stopTTS(); setState((s) => ({ ...s, mode })); }}
        />

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setToolsModal({ open: true, tab: 'search' })}
            title="Search syllabus, PYQs & notes (Ctrl+K)"
            className="inline-flex items-center gap-1 rounded-lg bg-white/[0.05] px-2.5 py-1 text-xs text-zinc-200 ring-1 ring-white/[0.08] hover:bg-white/[0.1]"
          >
            <Search className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden sm:inline">Search</span>
          </button>
          <button
            type="button"
            onClick={() => setToolsModal({ open: true, tab: 'manifest' })}
            title="Source Coverage Manifest & Visual Attributions"
            className="inline-flex items-center gap-1 rounded-lg bg-white/[0.05] px-2.5 py-1 text-xs text-emerald-300 ring-1 ring-white/[0.08] hover:bg-white/[0.1]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sources</span>
          </button>
          <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.06]">
            {['fast', 'deep'].map((d) => (
              <button
                key={d}
                onClick={() => { playToggleSound(); stopTTS(); setState((s) => ({ ...s, depth: d })); }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                  state.depth === d ? 'bg-white/10 text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              const next = !sfxOn;
              setSfxOn(next);
              setUiSoundEnabled(next);
              if (next) playToggleSound();
            }}
            title={sfxOn ? 'Mute UI click sounds' : 'Enable UI click sounds'}
            aria-label={sfxOn ? 'Mute UI click sounds' : 'Enable UI click sounds'}
            className="rounded-lg bg-white/[0.04] p-1.5 text-zinc-400 hover:bg-white/[0.08] hover:text-zinc-200"
          >
            {sfxOn ? <Volume2 className="h-3.5 w-3.5 text-emerald-400" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>
          <span className="inline-flex items-center gap-1 rounded-md bg-red-500/10 px-2 py-1 text-xs font-medium text-red-300">
            <AlertCircle className="h-3 w-3" /> {state.mistakes.length}
          </span>
          <button
            onClick={() => {
              stopTTS();
              localStorage.removeItem(STORE_KEY);
              setMockAnswers({});
              setMockIdx(0);
              setState({ unitIdx: 0, step: 1, mode: 'learn', depth: 'fast', src: 'simplified', completed: [], mistakes: [] });
            }}
            className="rounded-lg bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-400 hover:bg-white/[0.08] hover:text-zinc-200"
          >
            Reset
          </button>
        </div>
      </header>

      {/* Compact Read-Aloud Strip */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/[0.03] px-3.5 py-2 ring-1 ring-white/[0.06] backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => {
              if (window.speechSynthesis?.paused) return window.speechSynthesis.resume();
              speakFrom(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400/15 px-2.5 py-1 text-xs font-medium text-amber-200 hover:bg-amber-400/25"
          >
            <Volume2 className="h-3.5 w-3.5 text-amber-400" /> Read Aloud
          </button>
          <button
            onClick={() => {
              if (window.speechSynthesis?.speaking && !window.speechSynthesis.paused) {
                window.speechSynthesis.pause();
                setTtsPaused(true);
              } else if (window.speechSynthesis?.paused) {
                window.speechSynthesis.resume();
                setTtsPaused(false);
              }
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/[0.08]"
          >
            <Pause className="h-3.5 w-3.5" /> {ttsPaused ? 'Resume' : 'Pause'}
          </button>
          <button
            onClick={() => speakFrom(0)}
            className="inline-flex items-center gap-1 rounded-lg bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/[0.08]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Replay
          </button>
          <ElasticSlider value={parseFloat(speed)} onChange={setSpeed} />
          <span className="hidden text-[11px] text-zinc-500 sm:inline">Click any sentence to read from there</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.06]">
            {['simplified', 'original'].map((src) => (
              <button
                key={src}
                onClick={() => { stopTTS(); setState((s) => ({ ...s, src })); }}
                className={`rounded-md px-2 py-0.5 text-xs capitalize ${
                  state.src === src ? 'bg-white/10 text-zinc-100' : 'text-zinc-400'
                }`}
              >
                {src}
              </button>
            ))}
          </div>
          <button
            onClick={downloadScript}
            className="inline-flex items-center gap-1 rounded-lg bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/[0.08]"
          >
            <Download className="h-3.5 w-3.5" /> Script
          </button>
        </div>
      </div>

      {/* Zero-Scroll Main Workspace */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-[260px_1fr]">
        {/* Left Topic Roadmap */}
        <aside className="flex min-h-0 flex-col rounded-xl bg-white/[0.025] p-3 ring-1 ring-white/[0.06] backdrop-blur-md">
          <div className="mb-2 flex items-center justify-between px-1 text-xs">
            <span className="font-semibold text-zinc-200">Syllabus Roadmap</span>
            <span className="text-zinc-500">↑ / ↓</span>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto pr-1">
            <AnimatedList
              items={UNITS}
              selectedIndex={state.unitIdx}
              completedIds={state.completed}
              onSelect={(idx) => {
                stopTTS();
                setState((s) => ({ ...s, unitIdx: idx, step: 1 }));
              }}
            />
          </div>
        </aside>

        {/* Right Study Stage with ReactBits BorderGlow */}
        <BorderGlow className="flex min-h-0 flex-col">
        <main className="flex h-full min-h-0 flex-col p-4">
          {state.mode === 'learn' && (
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold tracking-tight text-zinc-50 sm:text-lg">
                  <BlurText text={u.title} />
                </h2>
                <Stepper
                  steps={STEPS}
                  currentStep={state.step}
                  onStepClick={(step) => { stopTTS(); setState((s) => ({ ...s, step })); }}
                />
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto pr-1">
                {state.step === 1 && (
                  <SpotlightCard className="h-full">
                    <div className="grid h-full grid-cols-1 items-center gap-4 lg:grid-cols-2">
                      <div className="space-y-3">
                        <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.06]">
                          <button
                            onClick={() => setStudyTab('overview')}
                            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                              studyTab === 'overview' ? 'bg-amber-400 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            Visual Overview
                          </button>
                          <button
                            onClick={() => setStudyTab('full')}
                            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                              studyTab === 'full' ? 'bg-amber-400 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            Full Unit Study
                          </button>
                          <button
                            onClick={() => setStudyTab('qa')}
                            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                              studyTab === 'qa' ? 'bg-emerald-400 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            5–15M Q&As
                          </button>
                        </div>

                        {studyTab === 'overview' && (
                          <>
                            <p className="text-sm leading-relaxed text-zinc-200">
                              {renderSentences(
                                (state.src === 'simplified' ? u.simplified : u.original).slice(
                                  0,
                                  state.depth === 'fast' ? 3 : 10
                                )
                              )}
                            </p>
                            <div className="rounded-lg bg-white/[0.04] px-3.5 py-2.5 text-sm text-zinc-300 ring-1 ring-amber-400/20">
                              <span className="font-semibold text-amber-400">Analogy: </span>
                              {renderSentences([u.analogy])}
                            </div>
                            <p className="text-xs text-zinc-400">
                              <span className="font-semibold text-zinc-300">Exam Example: </span>
                              {u.example}
                            </p>
                            {u.id === 8 && <LeadershipChecklist />}
                          </>
                        )}
                        {studyTab === 'full' && (
                          <div className="space-y-2.5">
                            <div className="flex flex-wrap gap-1.5">
                              {(FULL_STUDY[u.id] || []).map((sec, idx) => (
                                <button
                                  key={sec.title}
                                  onClick={() => setSectionIdx(idx)}
                                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                                    sectionIdx === idx
                                      ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                                      : 'bg-white/[0.04] text-zinc-400 hover:text-zinc-200'
                                  }`}
                                >
                                  {sec.title}
                                </button>
                              ))}
                            </div>
                            {FULL_STUDY[u.id]?.[sectionIdx] && (
                              <div
                                className="exam-ans max-h-[38vh] overflow-y-auto rounded-lg bg-black/30 p-3.5 text-sm text-zinc-200 ring-1 ring-white/[0.06]"
                                dangerouslySetInnerHTML={{ __html: FULL_STUDY[u.id][sectionIdx].html }}
                              />
                            )}
                          </div>
                        )}
                        {studyTab === 'qa' && (() => {
                          const list = DETAILED_ANSWERS[u.id] || [];
                          const item = list[qaIdx] || list[0];
                          return (
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex gap-1">
                                  {list.map((_, i) => (
                                    <button
                                      key={i}
                                      onClick={() => setQaIdx(i)}
                                      className={`rounded px-2 py-0.5 text-xs font-medium ${
                                        qaIdx === i ? 'bg-amber-400 text-zinc-950' : 'bg-white/[0.06] text-zinc-300'
                                      }`}
                                    >
                                      Q{i + 1}
                                    </button>
                                  ))}
                                </div>
                                <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.06]">
                                  <button
                                    onClick={() => setAnsStyle('simple')}
                                    className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                                      ansStyle === 'simple' ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-400'
                                    }`}
                                  >
                                    Simple
                                  </button>
                                  <button
                                    onClick={() => setAnsStyle('technical')}
                                    className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                                      ansStyle === 'technical' ? 'bg-amber-400 text-zinc-950' : 'text-zinc-400'
                                    }`}
                                  >
                                    Technical
                                  </button>
                                </div>
                              </div>
                              {item && (
                                <>
                                  <p className="text-xs font-semibold text-zinc-100">{item.question}</p>
                                  <div
                                    className="exam-ans max-h-[34vh] overflow-y-auto rounded-lg bg-black/30 p-3 text-xs leading-relaxed text-zinc-200 ring-1 ring-white/[0.06]"
                                    dangerouslySetInnerHTML={{
                                      __html: ansStyle === 'technical' ? item.technicalHtml : item.simpleHtml,
                                    }}
                                  />
                                </>
                              )}
                            </div>
                          );
                        })()}
                      </div>

                      <div className="flex flex-col items-center gap-2">
                        <div className="flex w-full flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex flex-wrap rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.06]">
                            <button
                              onClick={() => setMediaTab('image')}
                              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs ${
                                mediaTab === 'image' ? 'bg-white/10 text-zinc-100' : 'text-zinc-400'
                              }`}
                            >
                              <ImageIcon className="h-3 w-3" /> Infographic
                            </button>
                            {webVisual && (
                              <button
                                onClick={() => setMediaTab('web')}
                                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs ${
                                  mediaTab === 'web' ? 'bg-sky-500/20 text-sky-300' : 'text-zinc-400'
                                }`}
                              >
                                <Globe className="h-3 w-3" /> Web Diagram
                              </button>
                            )}
                            {u.videoId && (
                              <button
                                onClick={() => setMediaTab('video')}
                                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs ${
                                  mediaTab === 'video' ? 'bg-emerald-500/20 text-emerald-300' : 'text-zinc-400'
                                }`}
                              >
                                <Film className="h-3 w-3" /> Mini Video
                              </button>
                            )}
                          </div>

                          {(mediaTab === 'image' || (mediaTab === 'web' && webVisual)) && (
                            <div className="inline-flex items-center gap-1 rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.06]">
                              <button
                                aria-label="Zoom out image"
                                onClick={() => setImgZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                                className="rounded-md p-1 text-zinc-300 hover:bg-white/10"
                              >
                                <ZoomOut className="h-3.5 w-3.5" />
                              </button>
                              <span className="px-1.5 text-[11px] tabular-nums text-zinc-400">{Math.round(imgZoom * 100)}%</span>
                              <button
                                aria-label="Zoom in image"
                                onClick={() => setImgZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
                                className="rounded-md p-1 text-zinc-300 hover:bg-white/10"
                              >
                                <ZoomIn className="h-3.5 w-3.5" />
                              </button>
                              <button
                                aria-label="Fullscreen image"
                                onClick={() => setLightboxOpen(true)}
                                className="inline-flex items-center gap-1 rounded-md bg-amber-400/15 px-2 py-1 text-[11px] font-medium text-amber-300 hover:bg-amber-400/25"
                              >
                                <Maximize2 className="h-3 w-3" /> Full
                              </button>
                            </div>
                          )}
                        </div>

                        {mediaTab === 'image' && u.image && (
                          <TiltedCard className="w-full overflow-hidden rounded-xl">
                            <div className="max-h-[48vh] w-full overflow-auto rounded-xl bg-black/40 ring-1 ring-white/[0.08]">
                              <img
                                src={u.image}
                                alt={u.title}
                                onClick={() => setLightboxOpen(true)}
                                style={{ transform: `scale(${imgZoom})`, transformOrigin: 'top center' }}
                                className="max-h-[48vh] w-full cursor-zoom-in rounded-xl object-contain transition-transform duration-200"
                              />
                            </div>
                          </TiltedCard>
                        )}
                        {mediaTab === 'web' && webVisual && (
                          <div className="w-full space-y-1.5">
                            <div className="max-h-[44vh] w-full overflow-auto rounded-xl bg-white/95 p-3 ring-1 ring-white/20">
                              <img
                                src={webVisual.localSrc}
                                alt={webVisual.alt}
                                onClick={() => setLightboxOpen(true)}
                                style={{ transform: `scale(${imgZoom})`, transformOrigin: 'top center' }}
                                className="mx-auto max-h-[38vh] w-full cursor-zoom-in object-contain transition-transform duration-200"
                              />
                            </div>
                            <p className="text-[11px] text-zinc-400">
                              <span className="font-medium text-zinc-200">{webVisual.title}</span> · Author: {webVisual.author} ·{' '}
                              <a href={webVisual.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline">
                                {webVisual.license}
                              </a>{' '}
                              ·{' '}
                              <a href={webVisual.commonsUrl} target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
                                Wikimedia Commons
                              </a>
                            </p>
                          </div>
                        )}
                        {mediaTab === 'video' && u.videoId && (
                          <div className="w-full">
                            <MiniVideoPlayer videoId={u.videoId} />
                          </div>
                        )}

                        {unitWebRefs.length > 0 && (
                          <div className="w-full rounded-lg bg-white/[0.025] px-3 py-2 text-[11px] text-zinc-400 ring-1 ring-white/[0.06]">
                            {unitWebRefs.map((ref) => (
                              <div key={ref.id} className="flex flex-wrap items-center justify-between gap-1.5">
                                <span className="text-zinc-300">Source ref: “{ref.placeholderLabel}”</span>
                                <a
                                  href={ref.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-emerald-300 hover:underline"
                                >
                                  {ref.label} <ExternalLink className="h-3 w-3" />
                                </a>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                )}

                {state.step === 2 && (
                  <SpotlightCard>
                    <p className="mb-3 text-sm font-medium text-zinc-100">{renderSentences([u.check.q])}</p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {u.check.opts.map((opt, idx) => {
                        const picked = checkChoice === idx;
                        const correct = idx === u.check.ans;
                        let cls = 'bg-white/[0.03] text-zinc-300 ring-white/[0.08] hover:bg-white/[0.06]';
                        if (checkChoice !== null && picked && correct) cls = 'bg-emerald-500/15 text-emerald-200 ring-emerald-500/50';
                        else if (checkChoice !== null && picked && !correct) cls = 'bg-red-500/15 text-red-200 ring-red-500/50';
                        return (
                          <button
                            key={opt}
                            onClick={() => {
                              setCheckChoice(idx);
                              if (idx !== u.check.ans) logMistake(u);
                            }}
                            className={`rounded-lg p-3 text-left text-sm ring-1 transition-all ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {checkChoice !== null && (
                      <p className="mt-3 text-xs text-zinc-300">
                        <span className={checkChoice === u.check.ans ? 'font-semibold text-emerald-400' : 'font-semibold text-red-400'}>
                          {checkChoice === u.check.ans ? 'Correct. ' : 'Not quite. '}
                        </span>
                        {u.check.why}
                      </p>
                    )}
                  </SpotlightCard>
                )}

                {state.step === 3 && (
                  <SpotlightCard>
                    <p className="mb-2 text-sm font-medium text-zinc-100">{renderSentences([u.practice.q])}</p>
                    <textarea
                      rows={2}
                      placeholder="Draft your points before viewing the 70/70 model answer..."
                      className="my-2 w-full rounded-lg bg-black/40 p-3 text-sm text-zinc-200 ring-1 ring-white/[0.08] placeholder:text-zinc-600"
                    />
                    <button
                      onClick={() => toggleReveal('practice')}
                      className="rounded-lg bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-zinc-100 hover:bg-white/[0.12]"
                    >
                      {revealedIds.practice ? 'Hide 70/70 Answer' : 'Show 70/70 Model Answer'}
                    </button>
                    {revealedIds.practice && (
                      <div
                        className="exam-ans mt-3 rounded-lg bg-emerald-500/[0.06] p-3 text-sm text-zinc-300 ring-1 ring-emerald-500/20"
                        dangerouslySetInnerHTML={{ __html: u.practice.modelHtml }}
                      />
                    )}
                  </SpotlightCard>
                )}

                {state.step === 4 && (
                  <SpotlightCard>
                    <div className="space-y-3">
                      {u.pyqs.map((p, idx) => (
                        <div key={idx} className="rounded-lg bg-white/[0.02] p-3 ring-1 ring-white/[0.05]">
                          <span className="rounded bg-amber-400/15 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                            {p.tag}
                          </span>
                          <p className="my-1.5 text-sm text-zinc-100">{renderSentences([p.q])}</p>
                          <button
                            onClick={() => toggleReveal(`pyq-${idx}`)}
                            className="rounded-lg bg-white/[0.07] px-3 py-1 text-xs font-medium text-zinc-100 hover:bg-white/[0.12]"
                          >
                            {revealedIds[`pyq-${idx}`] ? 'Hide Answer' : 'Show 70/70 Exam Answer'}
                          </button>
                          {revealedIds[`pyq-${idx}`] && (
                            <div
                              className="exam-ans mt-2 rounded-lg bg-emerald-500/[0.06] p-3 text-sm text-zinc-300 ring-1 ring-emerald-500/20"
                              dangerouslySetInnerHTML={{ __html: p.aHtml }}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                )}

                {state.step === 5 && (
                  <SpotlightCard>
                    <h3 className="mb-3 text-sm font-semibold text-zinc-200">Active Recall Flashcard</h3>
                    <FlipCard front={u.flashcard.front} back={u.flashcard.back} />
                  </SpotlightCard>
                )}

                {state.step === 6 && (
                  <SpotlightCard>
                    <h3 className="mb-2 text-sm font-semibold text-zinc-200">Memory Reinforcement</h3>
                    {state.mistakes.length > 0 ? (
                      <div>
                        <p className="text-sm text-zinc-200">
                          <span className="font-semibold text-red-300">From Mistake Tracker: </span>
                          {state.mistakes[0].q}
                        </p>
                        <p className="my-2 text-sm text-emerald-300">Correct: {state.mistakes[0].correct}</p>
                        <button
                          onClick={() => setState((s) => ({ ...s, mistakes: s.mistakes.slice(1) }))}
                          className="rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs font-medium text-emerald-200"
                        >
                          Got it now
                        </button>
                      </div>
                    ) : (
                      <p className="text-sm text-zinc-300">
                        No pending mistakes. Quick recall from{' '}
                        <span className="font-semibold text-zinc-100">{UNITS[Math.max(0, state.unitIdx - 1)].title}</span>:{' '}
                        {UNITS[Math.max(0, state.unitIdx - 1)].flashcard.front}
                      </p>
                    )}
                  </SpotlightCard>
                )}

                {state.step === 7 && (
                  <HoloCard>
                    <h3 className="mb-2 text-base font-semibold text-zinc-100">
                      <DecryptedText text="Unit Ready to Complete" />
                    </h3>
                    <p className="mb-4 text-sm text-zinc-400">Mark {u.title} complete and advance to the next topic.</p>
                    <button
                      onClick={() =>
                        setState((s) => ({
                          ...s,
                          completed: s.completed.includes(u.id) ? s.completed : [...s.completed, u.id],
                          unitIdx: s.unitIdx < UNITS.length - 1 ? s.unitIdx + 1 : s.unitIdx,
                          step: 1,
                        }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
                    >
                      <Check className="h-4 w-4" /> Mark Complete & Next Unit
                    </button>
                  </HoloCard>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between pt-2 pr-14">
                <button
                  onClick={() => {
                    stopTTS();
                    setState((s) => {
                      if (s.step > 1) return { ...s, step: s.step - 1 };
                      if (s.unitIdx > 0) return { ...s, unitIdx: s.unitIdx - 1, step: 7 };
                      return s;
                    });
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/[0.08]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Back
                </button>
                <SpecularButton
                  onClick={() => {
                    stopTTS();
                    setState((s) => {
                      if (s.step < 7) return { ...s, step: s.step + 1 };
                      return {
                        ...s,
                        completed: s.completed.includes(u.id) ? s.completed : [...s.completed, u.id],
                        unitIdx: s.unitIdx < UNITS.length - 1 ? s.unitIdx + 1 : s.unitIdx,
                        step: 1,
                      };
                    });
                  }}
                >
                  {state.step < 7 ? 'Next Step' : 'Next Unit'} <ChevronRight className="h-4 w-4" />
                </SpecularButton>
              </div>
            </div>
          )}

          {state.mode === 'practice' && (
            <Carousel
              items={UNITS}
              index={state.unitIdx}
              onChange={(idx) => setState((s) => ({ ...s, unitIdx: idx }))}
              renderItem={(unit) => {
                const list = DETAILED_ANSWERS[unit.id] || [];
                const det = list[qaIdx] || list[0];
                return (
                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base font-semibold text-zinc-100">
                      5–15 Mark Answer · <DecryptedText text={unit.title} />
                    </h2>
                    <div className="flex items-center gap-2">
                      {list.length > 1 && (
                        <div className="flex gap-1">
                          {list.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setQaIdx(i)}
                              className={`rounded px-2 py-0.5 text-xs font-medium ${
                                qaIdx === i ? 'bg-amber-400 text-zinc-950' : 'bg-white/[0.06] text-zinc-300'
                              }`}
                            >
                              Q{i + 1}
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 ring-1 ring-white/[0.06]">
                        <button
                          onClick={() => setAnsStyle('simple')}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                            ansStyle === 'simple' ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          Simple English
                        </button>
                        <button
                          onClick={() => setAnsStyle('technical')}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                            ansStyle === 'technical' ? 'bg-amber-400 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          Technical (Advanced)
                        </button>
                      </div>
                    </div>
                  </div>
                  <SpotlightCard>
                    <p className="mb-2 text-sm font-medium text-zinc-100">{det?.question || unit.practice.q}</p>
                    <div
                      className="exam-ans max-h-[50vh] overflow-y-auto rounded-lg bg-black/30 p-3.5 text-sm text-zinc-200 ring-1 ring-white/[0.06]"
                      dangerouslySetInnerHTML={{
                        __html: ansStyle === 'technical' ? (det?.technicalHtml || unit.practice.modelHtml) : (det?.simpleHtml || unit.practice.modelHtml),
                      }}
                    />
                  </SpotlightCard>
                </div>
                );
              }}
            />
          )}

          {state.mode === 'recall' && (
            <div className="flex min-h-0 flex-1 flex-col justify-center">
              <div className="mb-1 text-center">
                <h2 className="text-base font-semibold text-zinc-100">Active Recall · Card Swap Deck</h2>
                <p className="text-xs text-zinc-500">Click to flip · Drag horizontally or use arrows to swap cards</p>
              </div>
              <CardSwap cards={UNITS} />
            </div>
          )}

          {state.mode === 'pyq' && (
            <PyqBankView
              initialUnitId="all"
              onJumpToUnit={(uid) => jumpToUnit(uid, 'full', 0)}
            />
          )}

          {state.mode === 'revision' && (
            <RevisionView
              units={UNITS}
              mistakes={state.mistakes}
              onJumpUnit={(idx, tab = 'overview') => jumpToUnit(UNITS[idx].id, tab, 0)}
              onOpenManifest={() => setToolsModal({ open: true, tab: 'manifest' })}
            />
          )}

          {state.mode === 'mock' && (
            <div className="flex min-h-0 flex-1 flex-col justify-between">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-base font-semibold text-zinc-100">
                    Mock Test (1-Mark Rapid Check · All {UNITS.length} Units) · Question {mockIdx + 1} of {UNITS.length}
                  </h2>
                  <span className="text-sm font-semibold text-emerald-400 tabular-nums">
                    Score: {Object.entries(mockAnswers).filter(([qi, oi]) => oi === UNITS[qi]?.check?.ans).length} / {UNITS.length}
                  </span>
                </div>
                <SpotlightCard>
                  <p className="mb-3 text-sm font-medium text-zinc-100">{UNITS[mockIdx].check.q}</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {UNITS[mockIdx].check.opts.map((opt, oi) => {
                      const picked = mockAnswers[mockIdx] === oi;
                      const done = mockAnswers[mockIdx] !== undefined;
                      const ok = oi === UNITS[mockIdx].check.ans;
                      let cls = 'bg-white/[0.03] text-zinc-300 ring-white/[0.08] hover:bg-white/[0.06]';
                      if (done && picked && ok) cls = 'bg-emerald-500/15 text-emerald-200 ring-emerald-500/50';
                      else if (done && picked && !ok) cls = 'bg-red-500/15 text-red-200 ring-red-500/50';
                      else if (done && ok) cls = 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30';
                      return (
                        <button
                          key={opt}
                          disabled={done}
                          onClick={() => {
                            setMockAnswers((m) => ({ ...m, [mockIdx]: oi }));
                            if (!ok) logMistake(UNITS[mockIdx]);
                          }}
                          className={`rounded-lg p-3 text-left text-sm ring-1 transition-all ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {mockAnswers[mockIdx] !== undefined && (
                    <p className="mt-3 text-xs text-zinc-300">
                      <span className={mockAnswers[mockIdx] === UNITS[mockIdx].check.ans ? 'font-semibold text-emerald-400' : 'font-semibold text-amber-300'}>
                        {mockAnswers[mockIdx] === UNITS[mockIdx].check.ans ? 'Correct. ' : 'Explanation: '}
                      </span>
                      {UNITS[mockIdx].check.why}
                    </p>
                  )}
                </SpotlightCard>
              </div>
              <div className="flex items-center justify-between pt-2 pr-14">
                <button
                  disabled={mockIdx === 0}
                  onClick={() => setMockIdx((i) => i - 1)}
                  className="rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300 disabled:opacity-40"
                >
                  ← Prev Q
                </button>
                <div className="flex flex-wrap gap-1">
                  {UNITS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setMockIdx(i)}
                      className={`h-7 w-7 rounded-md text-xs font-medium tabular-nums ${
                        mockIdx === i ? 'bg-amber-400 text-zinc-950' : 'bg-white/[0.05] text-zinc-300'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  disabled={mockIdx === UNITS.length - 1}
                  onClick={() => setMockIdx((i) => i + 1)}
                  className="rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 disabled:opacity-40"
                >
                  Next Q →
                </button>
              </div>
            </div>
          )}
        </main>
        </BorderGlow>
      </div>
      {/* ReactBits LiquidDrag & BubbleMenu */}
      <LiquidDrag title={u.flashcard.front} subtitle={u.flashcard.back.replace(/\n/g, ' · ')} />
      <BubbleMenu
        items={[
          { label: state.depth === 'fast' ? 'Switch to Deep Mode' : 'Switch to Fast Mode', icon: Zap, onClick: () => setState((s) => ({ ...s, depth: s.depth === 'fast' ? 'deep' : 'fast' })) },
          { label: 'Jump to PYQ 70/70', icon: FileText, onClick: () => setState((s) => ({ ...s, mode: 'pyq' })) },
          { label: 'Download Unit Script', icon: Download, onClick: downloadScript },
          { label: 'Reset Progress', icon: RotateCcw, onClick: () => { stopTTS(); localStorage.removeItem(STORE_KEY); setMockAnswers({}); setMockIdx(0); setState({ unitIdx: 0, step: 1, mode: 'learn', depth: 'fast', src: 'simplified', completed: [], mistakes: [] }); } },
        ]}
      />

      {/* Global Search & Source Manifest Modal */}
      <GlobalToolsModal
        open={toolsModal.open}
        initialTab={toolsModal.tab}
        onClose={() => setToolsModal((m) => ({ ...m, open: false }))}
        onJumpLesson={(uid, secIdx) => jumpToUnit(uid, 'full', secIdx)}
        onJumpPyq={(uid) => {
          const idx = UNITS.findIndex((x) => x.id === uid);
          setState((s) => ({ ...s, unitIdx: idx >= 0 ? idx : s.unitIdx, mode: 'pyq' }));
        }}
      />

      {/* Non-Blocking Notification Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            className="fixed bottom-4 left-4 z-50 flex max-w-md items-start gap-2 rounded-xl bg-zinc-900/95 px-3.5 py-2.5 text-xs text-zinc-200 ring-1 ring-amber-400/40 shadow-xl backdrop-blur-md"
          >
            <span className="flex-1 leading-relaxed">{toast}</span>
            <button
              aria-label="Dismiss notification"
              onClick={() => setToast(null)}
              className="rounded p-0.5 text-zinc-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Animated Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && ((mediaTab === 'web' && webVisual) || u.image) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col rounded-2xl bg-zinc-950/90 p-3 ring-1 ring-white/15"
            >
              <div className="mb-2 flex items-center justify-between px-2">
                <span className="text-sm font-medium text-zinc-200">
                  {mediaTab === 'web' && webVisual ? webVisual.title : u.title}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setImgZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                    className="rounded-lg bg-white/[0.06] p-1.5 text-zinc-200 hover:bg-white/10"
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="px-1.5 text-xs tabular-nums text-zinc-400">{Math.round(imgZoom * 100)}%</span>
                  <button
                    onClick={() => setImgZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
                    className="rounded-lg bg-white/[0.06] p-1.5 text-zinc-200 hover:bg-white/10"
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setLightboxOpen(false)}
                    className="ml-2 rounded-lg bg-white/[0.08] p-1.5 text-zinc-200 hover:bg-red-500/20 hover:text-red-300"
                    aria-label="Close fullscreen"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className={`min-h-0 flex-1 overflow-auto rounded-xl p-3 ${mediaTab === 'web' && webVisual ? 'bg-white/95' : 'bg-black/50'}`}>
                <img
                  src={mediaTab === 'web' && webVisual ? webVisual.localSrc : u.image}
                  alt={mediaTab === 'web' && webVisual ? webVisual.alt : u.title}
                  style={{ transform: `scale(${imgZoom})`, transformOrigin: 'top center' }}
                  className="mx-auto max-h-[80vh] w-auto object-contain transition-transform duration-200"
                />
              </div>
              {mediaTab === 'web' && webVisual && (
                <p className="mt-2 px-2 text-xs text-zinc-300">
                  Author: {webVisual.author} · License:{' '}
                  <a href={webVisual.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline">
                    {webVisual.license}
                  </a>{' '}
                  ·{' '}
                  <a href={webVisual.commonsUrl} target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
                    Wikimedia Commons Source
                  </a>
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
