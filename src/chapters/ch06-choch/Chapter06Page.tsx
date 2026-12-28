import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, RefreshCw } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH06_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH06_QUIZ: QuizQuestion[] = [
  {
    id: 'c6q1',
    prompt: 'In an active uptrend (HH 112 → HL 104 → HH 120), what event prints the FIRST bearish CHoCH?',
    options: [
      'Price closing back below 112 after touching 120',
      'Price breaking below 104 (the HL that created the 120 high)',
      'Price printing a single red engulfing candle at 118',
    ],
    correctIndex: 1,
    explanation: 'CHoCH requires breaking the defending swing low (104) that launched the latest high — not just pulling back inside the leg.',
  },
  {
    id: 'c6q2',
    prompt: 'After spotting a 15m CHoCH against a 4H uptrend, what is the disciplined reaction?',
    options: [
      'Assume an instant full-trend reversal and risk double size short',
      'Treat it as an early alert — check HTF context, displacement, and wait for retest confirmation',
      'Ignore it completely because CHoCH never works on 15m charts',
    ],
    correctIndex: 1,
    explanation: 'A CHoCH is a yellow warning light, not a guarantee — especially when fighting a strong higher-timeframe trend.',
  },
  {
    id: 'c6q3',
    prompt: 'Which clue most reliably separates a true Reversal CHoCH from a deep pullback trap?',
    options: [
      'Price swept a major high/liquidity pool, then broke the defending HL with strong body-close displacement',
      'Price drifted sideways in tight overlapping bars and wicked 1 tick below a minor low',
      'The break candle happened during the quietest midday lunch hour',
    ],
    correctIndex: 0,
    explanation: 'Sweeping fuel followed by aggressive counter-trend displacement shows genuine shift in participation.',
  },
  {
    id: 'c6q4',
    prompt: 'Price prints a bearish CHoCH on a pullback, then shoots right back above the old high with strong green bodies. What actually happened?',
    options: [
      'A textbook indicator bug on the exchange feed',
      'It swept a minor low for liquidity / deep pullback inside the intact larger trend',
      'Bearish BOS confirmation for lower lows',
    ],
    correctIndex: 1,
    explanation: 'Even valid-looking minor CHoCH breaks fail regularly — accepting that and respecting stops keeps losses tiny.',
  },
  {
    id: 'c6q5',
    prompt: 'In a downtrend (LH 96 → LL 88 → LH 93 → LL 84), which level must close above to trigger a Bullish CHoCH?',
    options: ['96 (older major high)', '93 (the LH that pushed price to 84)', '88 (prior broken low)'],
    correctIndex: 1,
    explanation: 'The most recent defending Lower High (93) is the immediate structural barrier buyers must reclaim first.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
  onOpenSandbox: () => void;
}

export function Chapter06Page({ progress, onSaveProgress, onNextChapter, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [compare, setCompare] = useState<'reversal' | 'pullback'>('reversal');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part II · Chapter 06
          </div>
          <h1>Change of Character (CHoCH / MSS)</h1>
          <p className="chapter-lead">
            Spot the first warning that control may be flipping — and avoid the #1 beginner mistake of confusing a deep pullback with a reversal.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try CHoCH Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <RefreshCw size={15} /> 1. CHoCH vs. Pullback
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH06_GUIDE} nextLabel="Open 1. CHoCH vs. Pullback" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <>
          <TryThisCard
            steps={[
              'On "True Reversal CHoCH", look at the dashed gold HL line — price slices cleanly below with displacement and fails to reclaim the prior High.',
              'Switch to "Deep Pullback Trap" — notice it only dips weakly below the minor low, sweeps stops, and immediately rallies to a new High!',
              'Key lesson: always check HOW price breaks (body close + velocity) AND WHERE it breaks from.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">CHoCH vs. Deep Pullback Comparison</div>
                <div className="panel-sub">The #1 beginner confusion solved side by side</div>
              </div>
              <div className="segmented">
                <button type="button" className={`seg-btn ${compare === 'reversal' ? 'active' : ''}`} onClick={() => setCompare('reversal')}>
                  True Reversal CHoCH
                </button>
                <button type="button" className={`seg-btn ${compare === 'pullback' ? 'active' : ''}`} onClick={() => setCompare('pullback')}>
                  Deep Pullback Trap
                </button>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 640 230" style={{ width: '100%', minWidth: 480, height: 'auto', display: 'block', maxHeight: 260 }}>
                {compare === 'reversal' ? (
                  <>
                    {/* Uptrend into high then sharp CHoCH down */}
                    <polyline points="36,188 106,128 164,154 242,74 300,112 374,38" fill="none" stroke="var(--bull)" strokeWidth={2.5} strokeLinejoin="round" />
                    <line x1={300} y1={112} x2={520} y2={112} stroke="var(--accent)" strokeWidth={1.6} strokeDasharray="5 4" />
                    <text x={526} y={116} fill="var(--accent)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700">CHoCH</text>
                    <polyline points="374,38 438,158 492,102 582,196" fill="none" stroke="var(--bear)" strokeWidth={2.8} strokeLinejoin="round" />
                    <circle cx={300} cy={112} r={5} fill="var(--bull)" />
                    <text x={294} y={130} textAnchor="middle" fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)">Key HL</text>
                    <circle cx={438} cy={158} r={5} fill="var(--bear)" />
                    <text x={492} y={88} textAnchor="middle" fill="var(--bear)" fontSize="11" fontWeight="700">Failed LH retest</text>
                    <text x={576} y={214} textAnchor="middle" fill="var(--bear)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">Follow-up BOS</text>
                  </>
                ) : (
                  <>
                    <line x1={120} y1={164} x2={560} y2={164} stroke="var(--bull)" strokeWidth={1.3} strokeDasharray="4 4" />
                    <text x={120} y={180} fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)">Major HTF Protected Low (Intact!)</text>
                    <polyline points="36,192 140,126 210,164 316,58" fill="none" stroke="var(--bull)" strokeWidth={2.5} strokeLinejoin="round" />
                    <line x1={270} y1={108} x2={430} y2={108} stroke="var(--accent)" strokeWidth={1.4} strokeDasharray="4 3" />
                    <polyline points="316,58 358,108 398,88 436,134 486,78 584,26" fill="none" stroke="var(--text-secondary)" strokeWidth={2.5} strokeLinejoin="round" />
                    <circle cx={436} cy={134} r={5.5} fill="var(--accent)" />
                    <text x={436} y={152} textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">Swept minor low — NOT a reversal!</text>
                    <text x={560} y={22} textAnchor="middle" fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">New HH!</text>
                  </>
                )}
              </svg>
            </div>

            <div style={{ padding: '15px 18px', borderTop: '1px solid var(--border)' }}>
              <strong style={{ fontSize: 14 }}>
                {compare === 'reversal' ? 'True Reversal Sequence (CHoCH → LH → BOS)' : 'Deep Pullback Trap (Sweeps Minor Low & Resumes)'}
              </strong>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                {compare === 'reversal'
                  ? 'Price breaks decisively below the defending Higher Low, bounces weakly to form a Lower High (retest), and prints a follow-up bearish BOS — confirming buyers lost control.'
                  : 'Price merely dipped beneath an internal minor low to gather liquidity while the major Higher Low stayed completely untouched — then continued straight upward.'}
              </p>
            </div>
          </div>
        </>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 6 Checkpoint Quiz"
          subtitle="Verify CHoCH vs. deep pullback recognition"
          questions={CH06_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 7 (Internal vs. Swing)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
