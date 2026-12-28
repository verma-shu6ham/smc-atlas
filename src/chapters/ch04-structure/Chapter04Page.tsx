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
    prompt: 'Price makes Peak 108 → Dip 102 → Peak 114 → Dip 106. What structure is active?',
    options: ['Bearish (LH / LL)', 'Bullish (HH / HL)', 'Sideways consolidation range'],
    correctIndex: 1,
    explanation: 'Both the peak (114 > 108) and the valley (106 > 102) moved higher — classic bullish HH/HL structure.',
  },
  {
    id: 'c4q2',
    prompt: 'What goes wrong when a trader skips a valid fractal dip because "it looks messy against my uptrend"?',
    options: [
      'It creates hindsight curve-fitting and can hide early trend exhaustion or a genuine shift',
      'It lowers the broker spread automatically on the next trade',
      'It forces the higher timeframe to repaint older candles',
    ],
    correctIndex: 0,
    explanation: 'Deleting inconvenient swings lets bias override evidence — one objective fractal rule keeps your mapping honest.',
  },
  {
    id: 'c4q3',
    prompt: 'An uptrend prints 100→110, pulls back to 105, pushes to 112, then dumps sharply back to 105.5. What is this signaling?',
    options: [
      'Accelerating bullish continuation with clean displacement',
      'An early clue of exhaustion — smaller marginal highs paired with steeper pullbacks',
      'Guaranteed instant reversal — sell immediately without confirmation',
    ],
    correctIndex: 1,
    explanation: 'Marginal HH (+2 vs +10) plus a deep return to the prior HL shows waning buyer energy — tighten risk and watch the HL, rather than guessing blindly.',
  },
  {
    id: 'c4q4',
    prompt: 'In a tight sideways range bouncing between 24,800 and 25,000 three times, what builds just outside those boundaries?',
    options: [
      'Clean institutional trend support right at the midpoint (24,900)',
      'Thin air with fewer orders than the middle of the range',
      'Clusters of stop-losses and pending breakout orders (BSL above, SSL below)',
    ],
    correctIndex: 2,
    explanation: 'Visible horizontal walls invite range-fade stops and breakout stop orders right beyond both edges.',
  },
  {
    id: 'c4q5',
    prompt: 'In a downtrend (LH 110 → LL 102 → LH 107 → LL 99), price rallies strongly and closes at 108.5. How should you classify structure now?',
    options: [
      'Strictly unchanged bearish until 110 breaks too',
      'The Lower High (107) sequence just broke — reassess bias rather than blindly selling',
      'Immediately chase market longs with no stop-loss',
    ],
    correctIndex: 1,
    explanation: 'Closing above the most recent defending Lower High (107) disrupts the bearish ladder — Chapter 6 examines that CHoCH warning.',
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
