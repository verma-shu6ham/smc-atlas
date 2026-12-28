import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, Zap } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH13_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH13_QUIZ: QuizQuestion[] = [
  {
    id: 'c13q1',
    prompt: 'Which candle signature best defines institutional displacement?',
    options: [
      'A tiny 20% body bar with long equal wicks on both ends',
      'A large full-bodied bar (≥65% body, ≥1.5× avg recent range) closing near its extreme',
      'Any green candle that closes strictly 1 tick above the prior bar',
    ],
    correctIndex: 1,
    explanation: 'Displacement combines directional conviction (large body %) with unusual expansion (size relative to recent average range).',
  },
  {
    id: 'c13q2',
    prompt: 'Price sweeps below Equal Lows, then prints four small overlapping doji candles right at the low. What is the honest read?',
    options: [
      'Confirmed bullish displacement — enter aggressively immediately',
      'Lack of opposing conviction — risk of continued breakdown remains high; wait or pass',
      'Equal Lows always reverse within exactly 5 candles regardless of body size',
    ],
    correctIndex: 1,
    explanation: 'Without sharp displacement away from the swept pool, buyers have not proven aggressive control.',
  },
  {
    id: 'c13q3',
    prompt: 'Why is a massive 2.8× range candle during CPI news NOT automatically a clean SMC entry signal?',
    options: [
      'News candles spread widely and frequently whip back both sides, breaking normal structure assumptions',
      'News candles never leave Fair Value Gaps',
      'Big candles are only valid on daily charts',
    ],
    correctIndex: 0,
    explanation: 'Extreme event spikes distort liquidity and widen slippage — wait for post-news digestion and clean structure.',
  },
  {
    id: 'c13q4',
    prompt: 'If you wait for displacement after a sweep, what trade-off are you knowingly accepting?',
    options: [
      'Zero losses ever occur after displacement',
      'A slightly worse entry price / wider stop in exchange for filtering out weak fake reversals',
      'Lower risk-to-reward AND lower win rate simultaneously on every market',
    ],
    correctIndex: 1,
    explanation: 'Confirmation filters always trade entry immediacy for cleaner participation proof.',
  },
  {
    id: 'c13q5',
    prompt: 'When you tighten the Sandbox Displacement slider from 1.2× to 2.0× average range, what happens?',
    options: [
      'Far more noisy candles get flagged',
      'Fewer, more explosive momentum bars remain — cutting false signals inside sideways chop',
      'Candlestick prices rescale automatically',
    ],
    correctIndex: 1,
    explanation: 'Higher range-ratio thresholds isolate genuinely unusual expansion bars.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
  onOpenSandbox: () => void;
}

export function Chapter13Page({ progress, onSaveProgress, onNextChapter, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [bodyPct, setBodyPct] = useState(78);
  const [rangeMult, setRangeMult] = useState(1.9);

  const avgH = 56;
  const candH = Math.round(avgH * rangeMult);
  const bodyH = Math.round(candH * (bodyPct / 100));
  const wickH = Math.max(4, Math.round((candH - bodyH) / 2));
  const yTop = Math.max(16, 120 - candH / 2);
  const isDisp = bodyPct >= 65 && rangeMult >= 1.5;

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part IV · Chapter 13
          </div>
          <h1>Displacement — Spotting Real Conviction</h1>
          <p className="chapter-lead">
            Separate genuine institutional expansion from slow, overlapping drift before trusting any FVG or Order Block.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try Displacement Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Zap size={15} /> 1. Conviction Threshold Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH13_GUIDE} nextLabel="Open 1. Conviction Threshold Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'Drag Range vs. Avg down to 1.0× — notice even an 80% body looks ordinary beside normal bars.',
              'Now push Body % to 40% while Range is 2.0× — long wicks mean two-sided battle/indecision, NOT displacement!',
              'Dial BOTH Body ≥ 65% and Range ≥ 1.5× to see the clean green "DISPLACEMENT" trigger.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Displacement Rule Tester</div>
                <div className="panel-sub">Compare candle #4 against three average recent bars</div>
              </div>
              <span className={`pill mono ${isDisp ? 'pill-live' : 'pill-warn'}`}>
                {isDisp ? 'VALID DISPLACEMENT' : 'ORDINARY / WEAK BAR'}
              </span>
            </div>

            <div style={{ padding: '14px 16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14, borderBottom: '1px solid var(--border)' }}>
              <div className="slider-item">
                <label><span>Candle Body %</span><span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>{bodyPct}%</span></label>
                <input type="range" min={15} max={95} step={1} value={bodyPct} onChange={(e) => setBodyPct(Number(e.target.value))} />
              </div>
              <div className="slider-item">
                <label><span>Range vs. 14-Bar Avg</span><span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>{rangeMult.toFixed(1)}×</span></label>
                <input type="range" min={0.7} max={2.5} step={0.1} value={rangeMult} onChange={(e) => setRangeMult(Number(e.target.value))} />
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)' }}>
              <svg viewBox="0 0 560 220" style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 230 }}>
                {/* 3 baseline average bars */}
                {[
                  { x: 110, y: 120, b: 30, col: 'var(--bull)' },
                  { x: 185, y: 112, b: 24, col: 'var(--bear)' },
                  { x: 260, y: 126, b: 28, col: 'var(--bull)' },
                ].map((bar) => (
                  <g key={bar.x}>
                    <line x1={bar.x} x2={bar.x} y1={bar.y - avgH / 2} y2={bar.y + avgH / 2} stroke={bar.col} strokeWidth={2.5} />
                    <rect x={bar.x - 16} y={bar.y - bar.b / 2} width={32} height={bar.b} fill={bar.col} rx={3} opacity={0.75} />
                  </g>
                ))}
                <text x={185} y={196} textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)">Prior 14-Bar Avg (1.0×)</text>

                {/* Live candidate bar */}
                <line x1={390} x2={390} y1={yTop} y2={yTop + candH} stroke={isDisp ? 'var(--bull)' : 'var(--accent)'} strokeWidth={3} />
                <rect
                  x={366}
                  y={yTop + wickH}
                  width={48}
                  height={Math.max(4, bodyH)}
                  fill={isDisp ? 'var(--bull)' : 'var(--accent)'}
                  rx={4}
                />
                <text x={390} y={196} textAnchor="middle" fill={isDisp ? 'var(--bull)' : 'var(--accent)'} fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">
                  {rangeMult.toFixed(1)}× · {bodyPct}% body
                </text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 13 Checkpoint Quiz"
          subtitle="Master objective displacement rules before mapping FVGs"
          questions={CH13_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 14"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
