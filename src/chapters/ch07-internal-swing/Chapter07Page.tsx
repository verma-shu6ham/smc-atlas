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
    prompt: 'What is happening inside a single pullback of a strong 4H uptrend when you drop to the 15m chart?',
    options: [
      'A straight vertical line with zero structure',
      'An Internal bearish mini-downtrend (LH/LL) pulling price down inside the 4H uptrend',
      'The 4H trend automatically becomes invalid forever',
    ],
    correctIndex: 1,
    explanation: 'Price is fractal — pullbacks on higher timeframes appear as full mini-trends on lower timeframes.',
  },
  {
    id: 'c7q2',
    prompt: 'Why do beginners frequently lose money shorting a pullback inside a strong External uptrend?',
    options: [
      'They confuse the Internal bearish pullback with a major External reversal and short directly into big-timeframe buyers',
      'Shorting is never allowed on uptrends',
      'Indicators stop working during pullbacks',
    ],
    correctIndex: 0,
    explanation: 'Shorting into an External bullish wave fights the dominant tide — once the pullback taps a key zone, buyers can rip straight past the prior high.',
  },
  {
    id: 'c7q3',
    prompt: 'When is alignment strongest for a bullish continuation trade?',
    options: [
      'When External = Bullish AND Internal just finished pulling back and flips Bullish too',
      'When External = Bullish and Internal is crashing straight down',
      'When both sides show random choppy overlap',
    ],
    correctIndex: 0,
    explanation: 'Both the ocean tide (External) and the wave (Internal) push in the exact same direction.',
  },
  {
    id: 'c7q4',
    prompt: 'How do you keep your chart clean when tracking both External and Internal structure?',
    options: [
      'Draw thick glowing lines for every single 1-minute candle',
      'Limit yourself to just two visual layers: major Swing pivots vs. smaller Internal waves',
    ],
    correctIndex: 1,
    explanation: 'Two layers give you complete clarity without turning your screen into unreadable spaghetti.',
  },
  {
    id: 'c7q5',
    prompt: 'An External uptrend pulls back inside its range. Which level must break to cancel the External bullish bias?',
    options: ['Any tiny internal 5m low', 'The External Swing Low that launched the last major breakout'],
    correctIndex: 1,
    explanation: 'Minor internal breaks only describe the pullback — External bias flips only when the major Swing Low gives way.',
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
