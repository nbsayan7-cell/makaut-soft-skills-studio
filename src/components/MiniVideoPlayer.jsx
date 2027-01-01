import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Film } from 'lucide-react';

export function MiniVideoPlayer({ videoId }) {
  const canvasRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const frameRef = useRef(0);

  useEffect(() => {
    frameRef.current = 0;
    setProgress(0);
    setPlaying(true);
  }, [videoId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const total = 120;

    const draw = () => {
      const p = (frameRef.current % total) / total;
      setProgress(Math.round(p * 100));
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '600 14px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';

      if (videoId === 'commLoop') {
        const nodes = [
          { x: 80, y: 95, t: 'Sender' },
          { x: 220, y: 45, t: 'Message' },
          { x: 360, y: 45, t: 'Channel' },
          { x: 500, y: 95, t: 'Receiver' },
          { x: 290, y: 155, t: 'Feedback' },
        ];
        ctx.strokeStyle = '#27272a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(80, 95); ctx.lineTo(220, 45); ctx.lineTo(360, 45); ctx.lineTo(500, 95); ctx.lineTo(290, 155);
        ctx.closePath();
        ctx.stroke();
        const idx = Math.floor(p * 5);
        nodes.forEach((n, i) => {
          ctx.fillStyle = i === idx ? '#f59e0b' : '#18181b';
          ctx.beginPath(); ctx.arc(n.x, n.y, 28, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = i === idx ? '#f59e0b' : '#3f3f46';
          ctx.stroke();
          ctx.fillStyle = i === idx ? '#18181b' : '#fafafa';
          ctx.fillText(n.t, n.x, n.y + 5);
        });
        ctx.fillStyle = p > 0.35 && p < 0.55 ? '#ef4444' : '#71717a';
        ctx.fillText('Noise (Barrier)', 290, 98);
      } else if (videoId === 'eisenhower') {
        const quads = [
          { x: 20, y: 18, w: 260, h: 74, c: 'rgba(239,68,68,0.16)', t: 'Q1 DO NOW: Exam Tomorrow' },
          { x: 300, y: 18, w: 260, h: 74, c: 'rgba(16,185,129,0.16)', t: 'Q2 SCHEDULE: Daily Revision' },
          { x: 20, y: 102, w: 260, h: 74, c: 'rgba(245,158,11,0.16)', t: 'Q3 DELEGATE: Minor Errands' },
          { x: 300, y: 102, w: 260, h: 74, c: 'rgba(113,113,122,0.14)', t: 'Q4 ELIMINATE: Doomscrolling' },
        ];
        const active = Math.floor(p * 4);
        quads.forEach((q, i) => {
          ctx.fillStyle = q.c;
          ctx.fillRect(q.x, q.y, q.w, q.h);
          ctx.strokeStyle = i === active ? '#f59e0b' : '#27272a';
          ctx.lineWidth = i === active ? 2 : 1;
          ctx.strokeRect(q.x, q.y, q.w, q.h);
          ctx.fillStyle = '#fafafa';
          ctx.fillText(q.t, q.x + q.w / 2, q.y + 42);
        });
      } else if (videoId === 'circleControl') {
        const pulse = Math.sin(p * Math.PI * 2) * 8;
        ctx.fillStyle = 'rgba(239,68,68,0.14)'; ctx.beginPath(); ctx.arc(290, 96, 86, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(245,158,11,0.18)'; ctx.beginPath(); ctx.arc(290, 96, 58, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(16,185,129,0.28)'; ctx.beginPath(); ctx.arc(290, 96, 32 + pulse / 2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fafafa';
        ctx.fillText('Concern (Paper Difficulty)', 290, 26);
        ctx.fillText('Influence (Group Study)', 290, 56);
        ctx.fillText('CONTROL', 290, 101);
      } else if (videoId === 'decisionFlow') {
        const steps = ['1.Identify', '2.Criteria', '3.Options', '4.Evaluate', '5.Select', '6.Review'];
        const active = Math.floor(p * 6);
        steps.forEach((s, i) => {
          const x = 18 + i * 92;
          ctx.fillStyle = i === active ? '#f59e0b' : '#18181b';
          ctx.fillRect(x, 34, 84, 42);
          ctx.strokeStyle = i === active ? '#f59e0b' : '#27272a';
          ctx.strokeRect(x, 34, 84, 42);
          ctx.fillStyle = i === active ? '#18181b' : '#fafafa';
          ctx.fillText(s, x + 42, 60);
        });
        ctx.fillStyle = '#34d399';
        ctx.fillText('C Demo: marks = 72  ->  if (marks >= 60) First Division!', 290, 134);
      }
    };

    draw();
    if (!playing) return;
    const id = setInterval(() => {
      frameRef.current += 1;
      draw();
    }, 100);
    return () => clearInterval(id);
  }, [videoId, playing]);

  return (
    <div className="my-3 rounded-lg border border-zinc-800 bg-zinc-950 p-3">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-300">
          <Film className="h-3.5 w-3.5" /> Mini Explainer Video
        </span>
        <span className="text-zinc-500">Interactive Concept Loop</span>
      </div>
      <canvas ref={canvasRef} width={580} height={190} className="w-full rounded border border-zinc-800/80" />
      <div className="mt-2.5 flex items-center gap-2">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:border-zinc-500"
        >
          {playing ? <><Pause className="h-3 w-3" /> Pause</> : <><Play className="h-3 w-3" /> Play</>}
        </button>
        <button
          onClick={() => { frameRef.current = 0; setPlaying(true); }}
          className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:border-zinc-500"
        >
          <RotateCcw className="h-3 w-3" /> Replay
        </button>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full bg-amber-500 transition-all duration-100" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
