import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, Layers } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH07_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH07_QUIZ: QuizQuestion[] = [
  {
    id: 'c7q1',
    prompt: 'A 4H chart is in a clear uptrend (100 → 120) and pulls back smoothly to 112. On the 15m chart, what does that pullback usually look like?',
    options: [
      'A straight vertical candle with zero swing highs or lows',
      'An Internal bearish sequence (LH / LL) bringing price lower inside the 4H range',
      'Proof that the 4H uptrend permanently ended at 120',
    ],
    correctIndex: 1,
    explanation: 'Markets are fractal — higher-timeframe pullbacks unfold as mini counter-trends on lower timeframes.',
  },
  {
    id: 'c7q2',
    prompt: 'Why do intraday traders repeatedly get stopped out shorting a clean 15m downtrend inside a strong 4H uptrend?',
    options: [
      'Their shorts aim straight into the unmitigated 4H demand / protected HL where bigger buyers re-enter',
      'Shorting always loses money during daytime hours',
      '15m charts do not reflect real executed prices',
    ],
    correctIndex: 0,
    explanation: 'Counter-trend shorts fight the dominant tide — targets are often cut short once HTF buyers resume.',
  },
  {
    id: 'c7q3',
    prompt: 'Which scenario offers the cleanest trend-continuation alignment?',
    options: [
      'External = Bullish, Internal = crashing hard with full bearish displacement',
      'External = Bullish, Internal finishes pulling back and flips Bullish too',
      'External = Sideways chop, Internal = random high-wick spikes',
    ],
    correctIndex: 1,
    explanation: 'When the Internal pullback aligns back with the External trend, both timeframes push in the same direction.',
  },
  {
    id: 'c7q4',
    prompt: 'What is the main risk of tracking 4 nested structure layers (1D, 4H, 1H, 15m, 5m, 1m) all on one chart?',
    options: [
      'Every single bar breaks some tiny structure, causing conflicting signals and analysis paralysis',
      'It permanently corrupts the broker’s OHLC feed',
      'Bigger timeframes disappear from memory',
    ],
    correctIndex: 0,
    explanation: 'Keeping strictly two layers — External (bias) and Internal (timing) — preserves clarity.',
  },
  {
    id: 'c7q5',
    prompt: 'Inside an External bullish range (SL 100 → HH 120), price breaks below an internal 15m low at 114. Is External bias bearish now?',
    options: [
      'Yes — any swing break flips the entire chart bearish',
      'No — 100 is still intact; 114 breaking only signals the pullback is continuing deeper',
      'Yes, but only if RSI is below 50',
    ],
    correctIndex: 1,
    explanation: 'External bias only shifts once the major External Swing Low (100) gives way.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter07Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [showExternal, setShowExternal] = useState(true);
  const [showInternal, setShowInternal] = useState(true);

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part II · Chapter 07
          </div>
          <h1>Internal vs. Swing (External) Structure</h1>
          <p className="chapter-lead">
            Toggle the two fractal layers separately to see how mini-downtrends live inside major uptrend pullbacks.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Layers size={15} /> 1. Two-Layer Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH07_GUIDE} nextLabel="Open 1. Two-Layer Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <>
          <TryThisCard
            steps={[
              'Turn OFF "Internal Waves" first — notice how calm and obvious the big External uptrend looks!',
              'Now turn OFF "External Trend" and leave ONLY "Internal Waves" ON — notice how scary that pullback looks in isolation.',
              'Turn BOTH ON together to see the real picture: an internal mini-downtrend resting safely inside a giant bullish leg.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Fractal Layer Toggle</div>
                <div className="panel-sub">Ocean Tide (External) vs. Beach Ripples (Internal)</div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${showExternal ? 'btn-primary' : ''}`}
                  onClick={() => setShowExternal((v) => !v)}
                >
                  External Trend: {showExternal ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${showInternal ? 'btn-primary' : ''}`}
                  onClick={() => setShowInternal((v) => !v)}
                >
                  Internal Waves: {showInternal ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 640 250" style={{ width: '100%', minWidth: 480, height: 'auto', display: 'block', maxHeight: 280 }}>
                {/* Subtle shaded pullback zone */}
                <rect x={230} y={40} width={220} height={175} fill="var(--accent-soft)" opacity={0.35} rx={6} />
                <text x={352} y={28} textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)">
                  Single HTF Pullback Window
                </text>

                {/* External Layer */}
                {showExternal && (
                  <g>
                    <polyline
                      points="36,204 230,46 450,158 604,26"
                      fill="none"
                      stroke="var(--bull)"
                      strokeWidth={3.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx={36} cy={204} r={6} fill="var(--bull)" />
                    <text x={42} y={224} fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">External SL</text>
                    <circle cx={230} cy={46} r={6} fill="var(--bull)" />
                    <text x={218} y={36} textAnchor="end" fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">External HH</text>
                    <circle cx={450} cy={158} r={6} fill="var(--bull)" />
                    <text x={450} y={178} textAnchor="middle" fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">External HL (Protected!)</text>
                    <circle cx={604} cy={26} r={6} fill="var(--bull)" />
                    <text x={580} y={18} fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">New HH</text>
                  </g>
                )}

                {/* Internal Layer */}
                {showInternal && (
                  <g>
                    <polyline
                      points="36,204 88,144 126,164 176,94 202,110 230,46 268,96 300,76 342,124 382,104 450,158 492,106 520,126 566,64 604,26"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={1.8}
                      strokeDasharray={showExternal ? '4 3' : undefined}
                      strokeLinejoin="round"
                    />
                    <text x={320} y={142} textAnchor="middle" fill="var(--bear)" fontSize="11" fontWeight="600">
                      Internal LH → LL (Pullback trap!)
                    </text>
                    <circle cx={492} cy={106} r={4.5} fill="var(--accent)" />
                    <text x={516} y={96} fill="var(--accent)" fontSize="10.5" fontWeight="700">Internal flips ↑</text>
                  </g>
                )}
              </svg>
            </div>

            <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {showExternal && !showInternal && 'External Only: Crystal-clear bullish uptrend — zero confusion about who owns the chart.'}
                {!showExternal && showInternal && 'Internal Only: Inside the middle box, you see a mini-downtrend — easy to panic and short right at the bottom if you forgot the big picture!'}
                {showExternal && showInternal && 'Both Layers: You let the internal downtrend bring price down cheaply into your protected External HL, then wait for internal structure to flip back UP (alignment).'}
                {!showExternal && !showInternal && 'Turn at least one layer ON above to visualize price structure.'}
              </p>
            </div>
          </div>
        </>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 7 Checkpoint Quiz"
          subtitle="Master fractal layers before tackling Strong vs. Weak levels"
          questions={CH07_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 8 (Strong vs. Weak)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
