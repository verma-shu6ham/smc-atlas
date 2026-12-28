import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, ShieldCheck } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH23_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH23_QUIZ: QuizQuestion[] = [
  {
    id: 'c23q1',
    prompt: 'Where should a Stop-Loss logically be placed on a Long setup after a bullish SSL sweep?',
    options: [
      'Wherever limits the loss to an arbitrary 0.05% regardless of candle wicks',
      'Beyond the swept Swing Low (structural invalidation) plus a small spread/volatility buffer',
      'Directly at entry price before the first candle even moves',
    ],
    correctIndex: 1,
    explanation: 'If price breaks back below the swept low, the absorption thesis failed — position sizing adjusts units to keep 1R constant.',
  },
  {
    id: 'c23q2',
    prompt: 'Why does widening an honest stop from 0.2% to 0.6% NOT increase your dollar risk when using fixed fractional sizing?',
    options: [
      'Because you divide your fixed 1R risk amount by a 3× larger stop distance — cutting unit quantity to one-third',
      'Because wider stops never get hit in real markets',
      'Because exchanges refund fees on wider stops',
    ],
    correctIndex: 0,
    explanation: 'Qty = (Account × Risk%) ÷ Stop Distance. Unit size shrinks proportionally — keeping max loss strictly 1R AND cutting Fee Drag!',
  },
  {
    id: 'c23q3',
    prompt: 'You enter a Long at 100 toward clean Equal Highs at 110. Why do many experienced traders set TP around 109.6 instead of 110.2?',
    options: [
      'Price often wicks right into or just shy of EQH before reversing; placing TP slightly ahead avoids missed fills by a hair',
      'Equal Highs always reject price strictly at the midpoint, never touching the high wick',
      '109.6 always delivers higher R:R than 110.2',
    ],
    correctIndex: 0,
    explanation: 'Front-running the exact pool edge by a tiny margin increases fill consistency on real spreads.',
  },
  {
    id: 'c23q4',
    prompt: 'Price is floating at −0.8R right above your Stop-Loss. What is the single most destructive habit beginners commit?',
    options: [
      'Letting the pre-planned Stop-Loss take them out calmly for −1R',
      'Moving the Stop-Loss farther away ("giving it room") and turning a controlled −1R into a −4R account wound',
      'Reviewing the screenshot objectively after the session',
    ],
    correctIndex: 1,
    explanation: 'Never widen a live stop — invalidation exists to protect capital from catastrophic losses.',
  },
  {
    id: 'c23q5',
    prompt: 'Why is moving your stop to Break-Even too early (e.g., at +0.5R) often harmful to expectancy?',
    options: [
      'Normal pullback noise taps Break-Even constantly before winners ever reach +2R/+3R — slashing your Avg Win',
      'Break-Even stops always trigger massive extra losses',
      'Fees turn Break-Even stops into +2R wins automatically',
    ],
    correctIndex: 0,
    explanation: 'Premature BE feels emotionally safe yet chokes winners inside normal retests.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter23Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [stopStyle, setStopStyle] = useState<'tight' | 'structural'>('tight');

  const isTight = stopStyle === 'tight';

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part VI · Chapter 23
          </div>
          <h1>Stop-Loss, Take-Profit &amp; Invalidation</h1>
          <p className="chapter-lead">
            Place stops where the idea is proven wrong — not where ego wants a tiny number — and size units cleanly.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <ShieldCheck size={15} /> 1. Stop Buffer Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH23_GUIDE} nextLabel="Open 1. Stop Buffer Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'On "Tight Ego Stop", notice how the normal retest wick hits the stop BEFORE price flies up to Equal Highs.',
              'Switch to "Structural + Buffer" — the trade survives the retest and collects the full target (with smaller unit size keeping risk at 1R).',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Noise Wick vs. Structural Invalidation</div>
                <div className="panel-sub">Same 1% account risk — very different survival outcome</div>
              </div>
              <div className="segmented">
                <button type="button" className={`seg-btn ${isTight ? 'active' : ''}`} onClick={() => setStopStyle('tight')}>Tight Ego Stop</button>
                <button type="button" className={`seg-btn ${!isTight ? 'active' : ''}`} onClick={() => setStopStyle('structural')}>Structural + Buffer</button>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)' }}>
              <svg viewBox="0 0 600 220" style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 240 }}>
                {/* Target EQH line */}
                <line x1={60} x2={560} y1={42} y2={42} stroke="var(--bull)" strokeWidth={1.4} strokeDasharray="4 4" />
                <text x={556} y={36} textAnchor="end" fill="var(--bull)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">TP slightly below EQH</text>

                {/* Entry line */}
                <line x1={60} x2={560} y1={132} y2={132} stroke="var(--info, #4B91D6)" strokeWidth={1.5} />
                <text x={66} y={126} fill="var(--text-secondary)" fontSize="10.5" fontFamily="var(--font-mono)">Entry (100)</text>

                {/* Stop line */}
                <line
                  x1={60}
                  x2={560}
                  y1={isTight ? 156 : 196}
                  y2={isTight ? 156 : 196}
                  stroke="var(--bear)"
                  strokeWidth={1.8}
                  strokeDasharray="5 3"
                />
                <text x={66} y={isTight ? 150 : 210} fill="var(--bear)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">
                  {isTight ? 'Tight Stop (99.4) — Stopped by noise!' : 'Structural Stop below Low + Buffer (98.2)'}
                </text>

                {/* Price path */}
                <polyline
                  points="80,148 140,184 210,124 270,132 320,172 390,98 465,46 530,52"
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                />
                <circle cx={320} cy={172} r={5} fill={isTight ? 'var(--bear)' : 'var(--bull)'} />
                <text x={332} y={176} fill={isTight ? 'var(--bear)' : 'var(--bull)'} fontSize="10.5" fontWeight="700">
                  {isTight ? 'Wicked out (−1R)!' : 'Survived retest → TP!'}
                </text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 23 Checkpoint Quiz"
          subtitle="Verify disciplined invalidation & target rules"
          questions={CH23_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 24 (Risk)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
