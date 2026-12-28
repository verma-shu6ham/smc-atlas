import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, ScanLine } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH14_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH14_QUIZ: QuizQuestion[] = [
  {
    id: 'c14q1',
    prompt: 'Which exact condition defines a Bullish Fair Value Gap (BISI) across Candles 1, 2, and 3?',
    options: [
      'Candle 2 is green and larger than Candle 1',
      'Candle 3’s LOW is strictly higher than Candle 1’s HIGH (no wick overlap)',
      'Candle 3 closes above Candle 2’s midpoint regardless of wicks',
    ],
    correctIndex: 1,
    explanation: 'A true 3-candle imbalance exists only when Candle 1’s wick high and Candle 3’s wick low leave an untouched empty gap around Candle 2.',
  },
  {
    id: 'c14q2',
    prompt: 'What is Consequent Encroachment (CE)?',
    options: [
      'The 50% midpoint of the Fair Value Gap zone',
      'The outer stop-loss level 2 ATR below Candle 1',
      'The opening price of the daily candle',
    ],
    correctIndex: 0,
    explanation: 'CE is simply the exact halfway line inside the imbalance — bodies repeatedly respecting CE show defense of the gap.',
  },
  {
    id: 'c14q3',
    prompt: 'A bullish FVG gets filled and a full red candle CLOSES solidly BELOW Candle 1’s high (the bottom edge of the gap). How should you classify it now?',
    options: [
      'Still a fresh untouched bullish FVG to keep buying',
      'Failed / invalidated FVG (potential Inversion FVG flip)',
      'A confirmed Break of Structure upward',
    ],
    correctIndex: 1,
    explanation: 'A decisive close through the far boundary invalidates the original FVG idea — keeping broken xFVGs visible teaches honest filtering.',
  },
  {
    id: 'c14q4',
    prompt: 'Why does turning OFF "Show failed FVGs" when practicing create dangerous false confidence?',
    options: [
      'It hides how often isolated imbalances fail in chop, making FVGs appear near-100% reliable',
      'It changes candle high/low prices on historical data',
      'It automatically hides all valid bullish gaps too',
    ],
    correctIndex: 0,
    explanation: 'Survivorship bias makes any pattern look magical if you hide the failures.',
  },
  {
    id: 'c14q5',
    prompt: 'Which FVG generally carries better context?',
    options: [
      'A tiny 1-tick gap inside overlapping sideways Asian chop',
      'A clean gap created by strong displacement RIGHT after sweeping HTF-aligned liquidity',
      'Whichever gap sits directly opposite the 4H trend with no sweep',
    ],
    correctIndex: 1,
    explanation: 'Context (liquidity sweep + displacement + HTF alignment) separates useful imbalances from random noise gaps.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
  onOpenSandbox: () => void;
}

export function Chapter14Page({ progress, onSaveProgress, onNextChapter, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [mode, setMode] = useState<'bisi' | 'sibi' | 'mitigated' | 'failed'>('bisi');

  const isBear = mode === 'sibi';
  const showGap = true;

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part IV · Chapter 14
          </div>
          <h1>Fair Value Gaps (FVG) &amp; Imbalances</h1>
          <p className="chapter-lead">
            Spot exact 3-candle BISI/SIBI pockets, 50% CE midpoints, and invalidated xFVG flips — without hiding failed gaps.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try FVGs Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <ScanLine size={15} /> 1. 3-Candle FVG Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH14_GUIDE} nextLabel="Open 1. 3-Candle FVG Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'Click "Bull BISI" and trace the empty zone between Candle #1’s top wick and Candle #3’s bottom wick.',
              'Click "Mitigated (50% CE)" — watch Candle #4 dip to the dashed midpoint and bounce.',
              'Click "Failed → xFVG" — a full close through the far edge breaks the gap (honest mode shows these in amber!).',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">FVG Lifecycle Explorer</div>
                <div className="panel-sub">Inspect fresh, mitigated, and broken imbalance boxes</div>
              </div>
              <div className="segmented">
                <button type="button" className={`seg-btn ${mode === 'bisi' ? 'active' : ''}`} onClick={() => setMode('bisi')}>Bull BISI</button>
                <button type="button" className={`seg-btn ${mode === 'sibi' ? 'active' : ''}`} onClick={() => setMode('sibi')}>Bear SIBI</button>
                <button type="button" className={`seg-btn ${mode === 'mitigated' ? 'active' : ''}`} onClick={() => setMode('mitigated')}>50% CE Tap</button>
                <button type="button" className={`seg-btn ${mode === 'failed' ? 'active' : ''}`} onClick={() => setMode('failed')}>Failed (xFVG)</button>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)' }}>
              <svg viewBox="0 0 600 220" style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 240 }}>
                {showGap && !isBear && (
                  <g>
                    <rect
                      x={100}
                      y={96}
                      width={420}
                      height={44}
                      fill={mode === 'failed' ? 'var(--accent-soft)' : 'var(--bull-soft)'}
                      stroke={mode === 'failed' ? 'var(--accent)' : 'var(--bull)'}
                      strokeDasharray="4 3"
                      rx={3}
                    />
                    <line x1={100} x2={520} y1={118} y2={118} stroke={mode === 'failed' ? 'var(--accent)' : 'var(--bull)'} strokeWidth={1.2} strokeDasharray="2 3" />
                    <text x={514} y={113} textAnchor="end" fill={mode === 'failed' ? 'var(--accent)' : 'var(--bull)'} fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">
                      {mode === 'failed' ? 'xFVG (Failed)' : '50% CE'}
                    </text>
                  </g>
                )}

                {!isBear ? (
                  <>
                    {/* C1 */}
                    <line x1={120} x2={120} y1={140} y2={192} stroke="var(--bull)" strokeWidth={2.5} />
                    <rect x={106} y={150} width={28} height={32} fill="var(--bull)" rx={3} />
                    {/* C2 Displacement */}
                    <line x1={190} x2={190} y1={62} y2={162} stroke="var(--bull)" strokeWidth={2.5} />
                    <rect x={176} y={70} width={28} height={84} fill="var(--bull)" rx={3} />
                    {/* C3 */}
                    <line x1={260} x2={260} y1={42} y2={96} stroke="var(--bull)" strokeWidth={2.5} />
                    <rect x={246} y={50} width={28} height={34} fill="var(--bull)" rx={3} />
                    <text x={120} y={208} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">C1 High</text>
                    <text x={190} y={208} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">C2 Disp</text>
                    <text x={260} y={208} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">C3 Low</text>

                    {mode === 'mitigated' && (
                      <>
                        <line x1={345} x2={345} y1={52} y2={120} stroke="var(--bear)" strokeWidth={2.5} />
                        <rect x={331} y={58} width={28} height={42} fill="var(--bear)" rx={3} />
                        <line x1={415} x2={415} y1={40} y2={108} stroke="var(--bull)" strokeWidth={2.5} />
                        <rect x={401} y={48} width={28} height={48} fill="var(--bull)" rx={3} />
                      </>
                    )}
                    {mode === 'failed' && (
                      <>
                        <line x1={345} x2={345} y1={66} y2={172} stroke="var(--bear)" strokeWidth={2.5} />
                        <rect x={331} y={76} width={28} height={86} fill="var(--bear)" rx={3} />
                        <text x={345} y={190} textAnchor="middle" fill="var(--bear)" fontSize="10.5" fontWeight="700">Body closed below C1!</text>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <rect x={100} y={84} width={420} height={44} fill="var(--bear-soft)" stroke="var(--bear)" strokeDasharray="4 3" rx={3} />
                    <line x1={100} x2={520} y1={106} y2={106} stroke="var(--bear)" strokeWidth={1.2} strokeDasharray="2 3" />
                    <text x={514} y={101} textAnchor="end" fill="var(--bear)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">50% CE (SIBI)</text>
                    {/* C1 */}
                    <line x1={120} x2={120} y1={28} y2={84} stroke="var(--bear)" strokeWidth={2.5} />
                    <rect x={106} y={36} width={28} height={36} fill="var(--bear)" rx={3} />
                    {/* C2 */}
                    <line x1={190} x2={190} y1={60} y2={164} stroke="var(--bear)" strokeWidth={2.5} />
                    <rect x={176} y={68} width={28} height={86} fill="var(--bear)" rx={3} />
                    {/* C3 */}
                    <line x1={260} x2={260} y1={128} y2={188} stroke="var(--bear)" strokeWidth={2.5} />
                    <rect x={246} y={140} width={28} height={36} fill="var(--bear)" rx={3} />
                    <text x={120} y={208} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">C1 Low</text>
                    <text x={190} y={208} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">C2 Disp</text>
                    <text x={260} y={208} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">C3 High</text>
                  </>
                )}
              </svg>
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 14 Checkpoint Quiz"
          subtitle="Check your FVG anatomy and honest invalidation rules"
          questions={CH14_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 15"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
