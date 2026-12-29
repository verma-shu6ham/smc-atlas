import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, Repeat } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH16_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH16_QUIZ: QuizQuestion[] = [
  {
    id: 'c16q1',
    prompt: 'What is the single structural difference between a Bearish Breaker Block and a Bearish Mitigation Block?',
    options: [
      'A Breaker forms after price sweeps a prior swing high (HH) before breaking the bullish OB; a Mitigation Block fails to take that high (LH)',
      'A Breaker only exists on the 1-minute chart while Mitigation Blocks only exist on the daily chart',
      'A Mitigation Block must contain three consecutive Fair Value Gaps',
    ],
    correctIndex: 0,
    explanation: 'Both are failed Order Blocks flipping roles — the prior liquidity sweep (HH vs. LH for bearish, LL vs. HL for bullish) separates Breaker from Mitigation.',
  },
  {
    id: 'c16q2',
    prompt: 'Why do traders who bought the false breakout above resistance contribute to selling pressure when price retests a Bearish Breaker?',
    options: [
      'They are underwater and often place exit sell orders near their original entry to escape at breakeven',
      'Brokers automatically double their short positions without asking',
      'The failed Order Block permanently blocks price from ever going higher again',
    ],
    correctIndex: 0,
    explanation: 'Underwater longs selling to break even combine with fresh trend sellers at the flipped OB level.',
  },
  {
    id: 'c16q3',
    prompt: 'Price closes cleanly above a Bearish Breaker zone after testing it once and keeps expanding upward. What should you do?',
    options: [
      'Keep shorting because Breaker Blocks always hold on the second or third touch',
      'Accept the invalidation calmly — a Breaker is just a flipped S/R zone and still fails regularly',
      'Relabel the trade as a Mitigation Block and widen your Stop-Loss',
    ],
    correctIndex: 1,
    explanation: 'Never bend labels to avoid taking a planned −1R stop.',
  },
  {
    id: 'c16q4',
    prompt: 'In plain classical price action, what is a Breaker Block functionally equivalent to?',
    options: [
      'A moving average golden cross',
      'A failed swing / stop-hunt followed by broken support turning into resistance (S/R flip)',
      'A guaranteed zero-drawdown scalping indicator',
    ],
    correctIndex: 1,
    explanation: 'Knowing the plain-English equivalent prevents hype and keeps you grounded.',
  },
  {
    id: 'c16q5',
    prompt: 'Which Trader habit uses Ch. 16 properly without adding chart clutter?',
    options: [
      'Stacking 15 overlapping OB, Breaker, Mitigation, and Unicorn boxes on every candle',
      'Using failed xOB zones only as secondary context when HTF bias, sweep, and R:R already align',
      'Replacing Stop-Losses with Breaker Block labels',
    ],
    correctIndex: 1,
    explanation: 'Simple confluence beats acronym overload every time.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
  onOpenSandbox: () => void;
}

export function Chapter16Page({ progress, onSaveProgress, onNextChapter, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [kind, setKind] = useState<'breaker' | 'mitigation'>('breaker');

  const isBreaker = kind === 'breaker';

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part IV · Chapter 16
          </div>
          <h1>Breaker &amp; Mitigation Blocks</h1>
          <p className="chapter-lead">
            Understand how failed Order Blocks flip roles into resistance/support — and when a sweep happened first.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Inspect xOBs Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Repeat size={15} /> 1. Breaker vs. Mitigation
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH16_GUIDE} nextLabel="Open 1. Breaker vs. Mitigation" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'Start on "Bearish Breaker" — notice Peak #2 SWEPT above Peak #1 (taking BSL stops) before slicing down through the old bullish OB.',
              'Switch to "Bearish Mitigation" — notice Peak #2 stopped SHORT (Lower High, zero sweep) before breaking the same OB.',
              'Watch the retest point in both: old demand (dashed box) flips into potential supply.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">{isBreaker ? 'Bearish Breaker Block' : 'Bearish Mitigation Block'}</div>
                <div className="panel-sub">
                  {isBreaker
                    ? 'Prior High swept (HH) → OB broken sharply → retest flips to resistance'
                    : 'Failure swing (LH, no sweep) → OB broken → retest flips to resistance'}
                </div>
              </div>
              <div className="segmented">
                <button type="button" className={`seg-btn ${isBreaker ? 'active' : ''}`} onClick={() => setKind('breaker')}>Breaker (Sweep)</button>
                <button type="button" className={`seg-btn ${!isBreaker ? 'active' : ''}`} onClick={() => setKind('mitigation')}>Mitigation (No Sweep)</button>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 640 245" style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block', maxHeight: 260 }}>
                {/* Prior High reference line */}
                <line x1={110} x2={340} y1={76} y2={76} stroke="var(--accent)" strokeWidth={1.3} strokeDasharray="4 4" />
                <text x={112} y={69} fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">
                  Prior High (BSL)
                </text>

                {/* Failed OB zone flipping into supply */}
                <rect x={198} y={120} width={385} height={28} fill="var(--bear-soft)" stroke="var(--bear)" strokeDasharray="4 3" rx={4} />
                <text x={576} y={138} textAnchor="end" fill="var(--bear)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">
                  {isBreaker ? 'Failed +OB → Bearish Breaker' : 'Failed +OB → Mitigation Block'}
                </text>

                {/* Price path */}
                <polyline
                  points={
                    isBreaker
                      ? '46,188 128,76 212,134 294,38 386,192 466,130 562,218'
                      : '46,188 128,76 212,134 294,98 386,192 466,130 562,218'
                  }
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth={2.6}
                  strokeLinejoin="round"
                />

                {/* Key markers */}
                <circle cx={128} cy={76} r={4.5} fill="var(--accent)" />
                <circle cx={212} cy={134} r={5} fill="var(--bull)" />
                <text x={212} y={162} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontFamily="var(--font-mono)">Old +OB</text>

                <circle cx={294} cy={isBreaker ? 38 : 98} r={5} fill={isBreaker ? 'var(--bear)' : 'var(--accent)'} />
                <text x={294} y={isBreaker ? 26 : 90} textAnchor="middle" fill={isBreaker ? 'var(--bear)' : 'var(--accent)'} fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">
                  {isBreaker ? 'HH Sweep!' : 'LH (No Sweep)'}
                </text>

                <circle cx={466} cy={130} r={5.5} fill="var(--bear)" />
                <text x={466} y={114} textAnchor="middle" fill="var(--bear)" fontSize="10.5" fontWeight="700">
                  Retest (S/R Flip)
                </text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 16 Checkpoint Quiz"
          subtitle="Separate Breaker vs. Mitigation honestly without label clutter"
          questions={CH16_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 17"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
