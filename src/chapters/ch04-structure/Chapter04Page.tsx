import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, TrendingUp, Play, RotateCcw } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH04_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const SCENARIOS = {
  bull: {
    label: 'Bullish (HH/HL)',
    desc: 'Each peak beats the previous peak and every pullback holds above the previous low — buyers remain in full control.',
    points: [
      { x: 40, y: 175, label: 'Start', tone: 'muted' },
      { x: 118, y: 120, label: 'HH', tone: 'bull' },
      { x: 196, y: 148, label: 'HL', tone: 'bull' },
      { x: 274, y: 84, label: 'HH', tone: 'bull' },
      { x: 352, y: 116, label: 'HL', tone: 'bull' },
      { x: 430, y: 50, label: 'HH', tone: 'bull' },
      { x: 508, y: 88, label: 'HL', tone: 'bull' },
      { x: 586, y: 32, label: 'HH', tone: 'bull' },
    ],
  },
  bear: {
    label: 'Bearish (LH/LL)',
    desc: 'Each bounce caps below the prior ceiling (LH) and drops punch below the prior floor (LL) — sellers run the tape.',
    points: [
      { x: 40, y: 38, label: 'Start', tone: 'muted' },
      { x: 118, y: 98, label: 'LL', tone: 'bear' },
      { x: 196, y: 66, label: 'LH', tone: 'bear' },
      { x: 274, y: 132, label: 'LL', tone: 'bear' },
      { x: 352, y: 96, label: 'LH', tone: 'bear' },
      { x: 430, y: 162, label: 'LL', tone: 'bear' },
      { x: 508, y: 128, label: 'LH', tone: 'bear' },
      { x: 586, y: 186, label: 'LL', tone: 'bear' },
    ],
  },
  side: {
    label: 'Sideways (Range)',
    desc: 'Highs and lows bounce horizontally between clear walls — liquidity stacks above both edges until a real expansion breaks out.',
    points: [
      { x: 40, y: 152, label: 'RL', tone: 'warn' },
      { x: 118, y: 66, label: 'RH', tone: 'warn' },
      { x: 196, y: 150, label: 'EQ Low', tone: 'warn' },
      { x: 274, y: 68, label: 'EQ High', tone: 'warn' },
      { x: 352, y: 152, label: 'EQ Low', tone: 'warn' },
      { x: 430, y: 65, label: 'EQ High', tone: 'warn' },
      { x: 508, y: 149, label: 'EQ Low', tone: 'warn' },
      { x: 586, y: 67, label: 'EQ High', tone: 'warn' },
    ],
  },
};

const CH04_QUIZ: QuizQuestion[] = [
  {
    id: 'c4q1',
    prompt: 'Which sequence confirms a clean Bullish trend?',
    options: ['Lower Highs and Lower Lows', 'Higher Highs and Higher Lows', 'Equal Highs and Equal Lows'],
    correctIndex: 1,
    explanation: 'Uptrends make progressively higher peaks (HH) and hold progressively higher floors (HL).',
  },
  {
    id: 'c4q2',
    prompt: 'Why should you NEVER skip a valid swing just because it messes up your drawn line?',
    options: [
      'Because skipping inconvenient swings creates hindsight bias and hides early exhaustion',
      'Because every candle must be green',
      'Skipped swings do not affect trading',
    ],
    correctIndex: 0,
    explanation: 'Consistent objective mapping protects you from seeing trends that aren’t really there.',
  },
  {
    id: 'c4q3',
    prompt: 'What is the earliest visual clue of trend exhaustion in an uptrend?',
    options: [
      'Huge clean green candles breaking far above the last peak',
      'Shrinking new highs followed by unusually deep pullbacks toward the prior HL',
      'Low spread during London open',
    ],
    correctIndex: 1,
    explanation: 'When buyers struggle to push well past the previous HH and sellers push deeper than before, momentum is weakening.',
  },
  {
    id: 'c4q4',
    prompt: 'On a Sideways Range chart, what builds up right above the Equal Highs and below Equal Lows?',
    options: ['Nothing — price ignores ranges', 'Clusters of resting stop-losses and breakout orders', 'Only market orders'],
    correctIndex: 1,
    explanation: 'Visible flat highs/lows act like magnets for stop-losses — setting up the liquidity pools we study in Part III.',
  },
  {
    id: 'c4q5',
    prompt: 'If a downtrend prints LL → LH → LL → and then a candle pushes ABOVE the last LH, is the sequence still strictly bearish?',
    options: ['Yes, ignore it', 'No — the Lower High sequence just broke, signaling a warning to reassess'],
    correctIndex: 1,
    explanation: 'Breaking the defending Lower High disrupts the bearish ladder — we examine that exact signal (CHoCH) in Chapter 6.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter04Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [mode, setMode] = useState<'bull' | 'bear' | 'side'>('bull');
  const [shown, setShown] = useState(8);

  const sc = SCENARIOS[mode];
  const visiblePts = sc.points.slice(0, shown);
  const poly = visiblePts.map((p) => `${p.x},${p.y}`).join(' ');
  const lineCol = mode === 'bull' ? 'var(--bull)' : mode === 'bear' ? 'var(--bear)' : 'var(--accent)';

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part II · Chapter 04
          </div>
          <h1>Bullish, Bearish & Sideways Structure</h1>
          <p className="chapter-lead">
            Connect Chapter 3’s fractal swings into clean HH/HL, LH/LL, and Range maps — with zero curve-fitting.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <TrendingUp size={15} /> 1. Trend Mapper Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH04_GUIDE} nextLabel="Open 1. Trend Mapper Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <>
          <TryThisCard
            steps={[
              'Click "Step Swing" to watch HH and HL stair-step upward one leg at a time.',
              'Switch to "Bearish (LH/LL)" and compare how every bounce fails below the prior Lower High.',
              'Switch to "Sideways (Range)" to spot why flat highs and lows build resting stops for later chapters.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Interactive Structure Sequence</div>
                <div className="panel-sub">Map every confirmed swing without skipping inconvenient bars</div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <div className="segmented">
                  {(['bull', 'bear', 'side'] as const).map((m) => (
                    <button key={m} type="button" className={`seg-btn ${mode === m ? 'active' : ''}`} onClick={() => { setMode(m); setShown(8); }}>
                      {SCENARIOS[m].label}
                    </button>
                  ))}
                </div>
                <button type="button" className="btn btn-sm btn-primary" onClick={() => setShown((n) => (n < 8 ? n + 1 : 2))}>
                  <Play size={13} /> {shown < 8 ? `Step (${shown}/8)` : 'Replay'}
                </button>
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => setShown(8)} aria-label="Show all swings">
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>

            <div style={{ padding: '14px 16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 640 220" style={{ width: '100%', minWidth: 480, height: 'auto', display: 'block', maxHeight: 260 }}>
                {mode === 'side' && (
                  <>
                    <line x1={26} y1={66} x2={610} y2={66} stroke="var(--accent)" strokeWidth={1.3} strokeDasharray="4 4" />
                    <line x1={26} y1={151} x2={610} y2={151} stroke="var(--accent)" strokeWidth={1.3} strokeDasharray="4 4" />
                  </>
                )}
                <polyline points={poly} fill="none" stroke={lineCol} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
                {visiblePts.map((p, idx) => {
                  const isHigh = idx % 2 === 1 ? mode !== 'bear' : mode === 'bear';
                  return (
                    <g key={p.x}>
                      <circle cx={p.x} cy={p.y} r={5.5} fill={p.tone === 'muted' ? 'var(--text-muted)' : lineCol} />
                      <text
                        x={p.x}
                        y={isHigh ? p.y - 12 : p.y + 20}
                        textAnchor="middle"
                        fill={p.tone === 'muted' ? 'var(--text-muted)' : lineCol}
                        fontSize="11.5"
                        fontFamily="var(--font-mono)"
                        fontWeight="700"
                      >
                        {p.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>
              <strong style={{ fontSize: 14 }}>{sc.label}</strong>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{sc.desc}</p>
            </div>
          </div>
        </>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 4 Checkpoint Quiz"
          subtitle="Verify your ability to read HH/HL, LH/LL, and Range structure objectively"
          questions={CH04_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 5 (BOS)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
