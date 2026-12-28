import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, Droplets } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH09_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH09_QUIZ: QuizQuestion[] = [
  {
    id: 'c9q1',
    prompt: 'What orders make up Buy-Side Liquidity (BSL) resting above an obvious high?',
    options: [
      'Short sellers’ Stop-Losses (Market Buys) + breakout traders’ Buy Stops',
      'Only long sellers’ take-profits',
      'Inactive limit buys sitting 50% below price',
    ],
    correctIndex: 0,
    explanation: 'Both short stop-losses and breakout buyers trigger BUY orders above highs — creating concentrated BSL.',
  },
  {
    id: 'c9q2',
    prompt: 'If a large fund wants to accumulate a massive LONG (Buy) position without driving price far up, which pool helps them fill cheaply?',
    options: ['BSL above highs', 'SSL below obvious lows (forced Market Sells)'],
    correctIndex: 1,
    explanation: 'Triggered long stop-losses dump forced Market Sells below lows — giving large buyers abundant counterparties at a discount.',
  },
  {
    id: 'c9q3',
    prompt: 'What sits right below obvious lows (Support)?',
    options: ['Buy-Side Liquidity (BSL)', 'Sell-Side Liquidity (SSL)'],
    correctIndex: 1,
    explanation: 'Long traders hide stop-losses below support — closing longs fires Market SELL orders (SSL).',
  },
  {
    id: 'c9q4',
    prompt: 'What does "Draw on Liquidity" mean?',
    options: [
      'Random noise with no target',
      'The nearest clean BSL or SSL cluster that price is likely drawn toward next',
    ],
    correctIndex: 1,
    explanation: 'Once SSL is swept, opposing BSL above becomes the natural magnetic target (and vice versa).',
  },
  {
    id: 'c9q5',
    prompt: 'True or False: Only stop-losses create liquidity at highs and lows.',
    options: [
      'True',
      'False — breakout/breakdown stop entries and profit-taking orders also cluster at those same visible levels',
    ],
    correctIndex: 1,
    explanation: 'All three order groups concentrate at obvious highs and lows, multiplying the resting volume.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter09Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [filter, setFilter] = useState<'both' | 'bsl' | 'ssl'>('both');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part III · Chapter 09
          </div>
          <h1>What Liquidity Means on a Chart</h1>
          <p className="chapter-lead">
            Learn to look past candlesticks and see the hidden crowds of resting orders stacked above highs and below lows.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Droplets size={15} /> 1. BSL / SSL Map
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH09_GUIDE} nextLabel="Open 1. BSL / SSL Map" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <>
          <TryThisCard
            steps={[
              'Click "BSL Only" — notice every obvious high acts like a magnet for short stop-losses + breakout buyers.',
              'Click "SSL Only" — notice long traders tuck stop-losses under the clean lows right where institutions want to buy cheap.',
              'Switch back to "Both Pools" and imagine price bouncing like a pinball between those two shaded fuel zones.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Where Resting Orders Actually Stack</div>
                <div className="panel-sub">Filter Buy-Side vs. Sell-Side order pools on a realistic price swing</div>
              </div>
              <div className="segmented">
                <button type="button" className={`seg-btn ${filter === 'both' ? 'active' : ''}`} onClick={() => setFilter('both')}>Both Pools</button>
                <button type="button" className={`seg-btn ${filter === 'bsl' ? 'active' : ''}`} onClick={() => setFilter('bsl')}>BSL Only</button>
                <button type="button" className={`seg-btn ${filter === 'ssl' ? 'active' : ''}`} onClick={() => setFilter('ssl')}>SSL Only</button>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 640 260" style={{ width: '100%', minWidth: 480, height: 'auto', display: 'block', maxHeight: 280 }}>
                {/* BSL band */}
                {(filter === 'both' || filter === 'bsl') && (
                  <g>
                    <rect x={110} y={24} width={450} height={38} fill="var(--bear-soft)" stroke="var(--bear-border)" strokeDasharray="4 3" rx={6} />
                    <text x={335} y={40} textAnchor="middle" fill="var(--bear)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700">
                      BSL — Short Stops + Breakout Buys ($$$)
                    </text>
                    <text x={335} y={55} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5">
                      Institutions can SELL huge size into forced buyers here
                    </text>
                    <line x1={110} y1={66} x2={560} y2={66} stroke="var(--bear)" strokeWidth={1.5} strokeDasharray="4 4" />
                  </g>
                )}

                {/* SSL band */}
                {(filter === 'both' || filter === 'ssl') && (
                  <g>
                    <line x1={110} y1={188} x2={560} y2={188} stroke="var(--bull)" strokeWidth={1.5} strokeDasharray="4 4" />
                    <rect x={110} y={194} width={450} height={38} fill="var(--bull-soft)" stroke="var(--bull-border)" strokeDasharray="4 3" rx={6} />
                    <text x={335} y={210} textAnchor="middle" fill="var(--bull)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700">
                      SSL — Long Stops + Breakdown Sells ($$$)
                    </text>
                    <text x={335} y={225} textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5">
                      Institutions can BUY huge size from forced sellers here
                    </text>
                  </g>
                )}

                {/* Price wave */}
                <polyline
                  points="36,142 122,70 198,176 286,72 362,186 462,68 548,148 612,118"
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth={2.7}
                  strokeLinejoin="round"
                />
                {[
                  [122, 70], [286, 72], [462, 68],
                ].map(([x, y]) => (
                  <circle key={`h-${x}`} cx={x} cy={y} r={4.5} fill={filter === 'ssl' ? 'var(--text-muted)' : 'var(--bear)'} />
                ))}
                {[
                  [198, 176], [362, 186],
                ].map(([x, y]) => (
                  <circle key={`l-${x}`} cx={x} cy={y} r={4.5} fill={filter === 'bsl' ? 'var(--text-muted)' : 'var(--bull)'} />
                ))}
              </svg>
            </div>

            <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {filter === 'both' && 'Think of BSL and SSL as giant magnets bordering the chart. When one side is swept cleanly, the opposite pool frequently becomes the next Draw on Liquidity.'}
                {filter === 'bsl' && 'Buy-Side Liquidity sits above clean peaks. Every time price touches 100 and bounces down twice, more shorts pile in — stacking fresh BUY stop-losses above.'}
                {filter === 'ssl' && 'Sell-Side Liquidity sits below clean floors. Long traders tuck stop-losses beneath those lows, creating a pool of forced SELL orders ready to absorb large buyers.'}
              </p>
            </div>
          </div>
        </>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 9 Checkpoint Quiz"
          subtitle="Lock down BSL vs. SSL mechanics before mapping liquidity pools"
          questions={CH09_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 10 (Liquidity Pools)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
