import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, Play, RotateCcw, Layers } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH21_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const AMD_STEPS = [
  { title: '1. Accumulation (Open / Asia Range)', desc: 'Price opens at 100 and drifts quietly between 98 and 102 — building resting BSL above and SSL below.' },
  { title: '2. Manipulation (Judas Swing)', desc: 'London opens and pushes DOWN below the Open to 93.5 — triggering long stops & trapping breakout shorts (forming the lower wick!).' },
  { title: '3. Distribution (Real Expansion)', desc: 'With SSL cleared, aggressive buying reclaims 100 and launches price cleanly up to 114 — building the green body.' },
  { title: '4. Close Near Extreme', desc: 'Daily bar settles at 112.5 — looking "simple" on the 1D chart while hiding the entire 3-act battle inside 15m bars.' },
];

const CH21_QUIZ: QuizQuestion[] = [
  {
    id: 'c21q1',
    prompt: 'On a textbook bullish Power of 3 (AMD) day, what creates the LOWER wick of the green Daily candle?',
    options: [
      'The Manipulation / Judas Swing dipping below the Daily Open to sweep SSL before buyers expand upward',
      'Late afternoon profit taking right at the daily close',
      'Zero buying volume during the New York session',
    ],
    correctIndex: 0,
    explanation: 'Open → dip below (Manipulation = lower wick) → rally up (Distribution = body) → Close.',
  },
  {
    id: 'c21q2',
    prompt: 'What is the #1 mistake traders make when watching the Daily Open during a bearish AMD profile?',
    options: [
      'Waiting for a sweep above the Open before looking for shorts',
      'Buying the first fake rally above the Open blindly, becoming exit liquidity for the real distribution move downward',
      'Checking HTF bias first',
    ],
    correctIndex: 1,
    explanation: 'On bearish days, early upward pushes above the Open are frequently Manipulation traps.',
  },
  {
    id: 'c21q3',
    prompt: 'Which timeframe combination lets you actually observe AMD unfolding live?',
    options: [
      'Monthly chart alone with zero lower timeframe',
      '1D/4H candle context paired with 15m/5m intraday session structure',
      'Only tick-by-tick order prints with no candles',
    ],
    correctIndex: 1,
    explanation: 'Remember Ch. 01: one higher-timeframe candle compresses dozens of lower-timeframe battles.',
  },
  {
    id: 'c21q4',
    prompt: 'Suppose a strong trend day opens and rallies straight upward with NO downward Judas Swing. What is the honest takeaway?',
    options: [
      'The entire rally is fake and must crash below the Open before closing',
      'Not every session follows AMD cleanly — never force a reversal bias fighting pure momentum',
      'AMD only applies on weekends',
    ],
    correctIndex: 1,
    explanation: 'AMD is a recurring framework, never an inflexible law.',
  },
  {
    id: 'c21q5',
    prompt: 'What role does the Accumulation phase play before Manipulation begins?',
    options: [
      'It erases all resting orders on both sides of the market',
      'It compresses price into a tidy range where stops stack cleanly above and below',
      'It guarantees zero news volatility for 24 hours',
    ],
    correctIndex: 1,
    explanation: 'Tidy consolidation builds the fuel that Manipulation later harvests.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter21Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [step, setStep] = useState(1);

  const info = AMD_STEPS[step - 1];

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part V · Chapter 21
          </div>
          <h1>Power of 3 (AMD — Open, Judas, Close)</h1>
          <p className="chapter-lead">
            Step through how a single Daily green candle builds live — from quiet Accumulation through Manipulation into Distribution.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Layers size={15} /> 1. Daily Candle AMD Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH21_GUIDE} nextLabel="Open 1. Daily Candle AMD Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'Click "Next Step" from 1 → 4 and watch the right-hand Daily candle morph in sync with the 15m path on the left!',
              'Pay special attention to Step 2: the downward Judas dip becomes the lower wick of the green Daily bar.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">{info.title}</div>
                <div className="panel-sub">{info.desc}</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="btn btn-sm btn-primary" onClick={() => setStep((s) => (s < 4 ? s + 1 : 1))}>
                  <Play size={13} /> {step < 4 ? `Next (${step}/4)` : 'Replay'}
                </button>
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => setStep(1)} aria-label="Reset">
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 640 235" style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block', maxHeight: 255 }}>
                {/* Daily Open dashed line */}
                <line x1={30} x2={600} y1={145} y2={145} stroke="var(--accent)" strokeWidth={1.3} strokeDasharray="4 4" />
                <text x={474} y={160} textAnchor="end" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">Daily Open (100)</text>

                {/* Accumulation Box */}
                <rect x={44} y={128} width={116} height={34} fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="3 3" rx={4} />
                <polyline points="44,145 72,134 102,155 130,136 160,149" fill="none" stroke="var(--text)" strokeWidth={2.4} strokeLinejoin="round" />
                <text x={102} y={118} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontFamily="var(--font-mono)">Accumulation</text>

                {/* Step 2: Manipulation / Judas */}
                {step >= 2 && (
                  <>
                    <polyline points="160,149 216,198 260,145" fill="none" stroke="var(--bear)" strokeWidth={2.6} strokeLinejoin="round" />
                    <circle cx={216} cy={198} r={5} fill="var(--bear)" />
                    <text x={216} y={216} textAnchor="middle" fill="var(--bear)" fontSize="10.5" fontWeight="700">Judas Swing (SSL)</text>
                  </>
                )}

                {/* Step 3: Distribution */}
                {step >= 3 && (
                  <>
                    <polyline points="260,145 344,72 396,38" fill="none" stroke="var(--bull)" strokeWidth={2.8} strokeLinejoin="round" />
                    <text x={342} y={48} textAnchor="middle" fill="var(--bull)" fontSize="10.5" fontWeight="700">Distribution</text>
                  </>
                )}

                {/* Step 4: Close */}
                {step >= 4 && (
                  <>
                    <polyline points="396,38 432,54" fill="none" stroke="var(--bull)" strokeWidth={2.6} strokeLinejoin="round" />
                    <circle cx={432} cy={54} r={5} fill="var(--bull)" />
                  </>
                )}

                {/* Live Divider & Resulting 1D Candle */}
                <line x1={485} x2={485} y1={24} y2={212} stroke="var(--border-strong)" strokeWidth={1} strokeDasharray="3 4" />
                <text x={548} y={26} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">Resulting 1D Bar</text>
                {(() => {
                  const highY = step >= 3 ? 38 : 128;
                  const lowY = step >= 2 ? 198 : 162;
                  const closeY = step === 1 ? 149 : step === 2 ? 145 : step === 3 ? 38 : 54;
                  const bull = closeY <= 145;
                  const col = bull ? 'var(--bull)' : 'var(--bear)';
                  return (
                    <g>
                      <line x1={548} x2={548} y1={highY} y2={lowY} stroke={col} strokeWidth={3} strokeLinecap="round" />
                      <rect
                        x={526}
                        y={Math.min(145, closeY)}
                        width={44}
                        height={Math.max(4, Math.abs(145 - closeY))}
                        fill={col}
                        rx={3}
                      />
                    </g>
                  );
                })()}
              </svg>
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 21 Checkpoint Quiz"
          subtitle="Complete all of Part V — Time, Context & MTF!"
          questions={CH21_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 22 (Entry)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
