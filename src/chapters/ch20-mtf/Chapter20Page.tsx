import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, Compass } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH20_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';
type Bias = 'Bullish' | 'Bearish' | 'Range';

const CH20_QUIZ: QuizQuestion[] = [
  {
    id: 'c20q1',
    prompt: 'The 4H chart is in a clean bullish impulse with higher highs. The 15m chart prints a small bearish CHoCH mid-air. What is the safest interpretation?',
    options: [
      'The 4H trend is completely dead — immediately short with double risk',
      'Likely an internal 4H pullback heading down toward discount/SSL — wait for HTF demand reaction or pass',
      'Ignore the 4H chart completely whenever 15m flips red',
    ],
    correctIndex: 1,
    explanation: 'Lower timeframes frequently flip bearish simply to pull the higher timeframe back before continuing upward.',
  },
  {
    id: 'c20q2',
    prompt: 'What is the "future HTF close leak" bug during Replay backtesting?',
    options: [
      'Displaying the final completed 4H candle while replaying the first 15m candle inside that same 4H block',
      'Using a dark chart background during daytime sessions',
      'Aggregating four 15m candles into one 1H candle after all four close',
    ],
    correctIndex: 0,
    explanation: 'Knowing how the current 4H candle eventually closes ruins honest testing. Build the active HTF bar only from already-printed LTF bars.',
  },
  {
    id: 'c20q3',
    prompt: 'Which timeframe pairing is the cleanest intraday triplet?',
    options: ['1M / 15m / 1m', '4H / 15m / 5m', '1D / 12H / 8H'],
    correctIndex: 1,
    explanation: 'A ~4×–16× step ratio (4H → 15m → 5m) separates macro context, POI zone, and execution trigger cleanly.',
  },
  {
    id: 'c20q4',
    prompt: 'When 4H is stuck in a tight Range AND 15m is choppy with overlapping wicks, what is the highest-EV move?',
    options: ['Long the exact midpoint', 'Stand aside / Pass until a range edge is swept', 'Short every red 1-minute bar'],
    correctIndex: 1,
    explanation: 'No alignment and no edge = stay flat.',
  },
  {
    id: 'c20q5',
    prompt: 'Which role belongs to the Higher Timeframe (HTF) in top-down analysis?',
    options: [
      'Micro 1-tick stop-loss refinement',
      'Overall direction, dealing range, and main opposing liquidity target (Draw)',
      'Counting individual 1-minute dojis',
    ],
    correctIndex: 1,
    explanation: 'HTF gives the story and destination; LTF only sharpens timing and invalidation.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
  onOpenSandbox: () => void;
}

export function Chapter20Page({ progress, onSaveProgress, onNextChapter, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [htf, setHtf] = useState<Bias>('Bullish');
  const [ltf, setLtf] = useState<Bias>('Bearish');

  const matrix = (() => {
    if (htf === 'Bullish' && ltf === 'Bullish')
      return { tag: 'ALIGNED LONG', tone: 'pill-live', text: 'HTF & LTF agree upward. Look for pullbacks to fresh BISI/OB after minor IDM sweeps, targeting HTF BSL.' };
    if (htf === 'Bearish' && ltf === 'Bearish')
      return { tag: 'ALIGNED SHORT', tone: 'pill-bear', text: 'HTF & LTF agree downward. Watch for rallies sweeping internal highs into SIBI/OB, targeting HTF SSL.' };
    if (htf === 'Bullish' && ltf === 'Bearish')
      return { tag: 'COUNTER-TREND PULLBACK', tone: 'pill-warn', text: '15m is likely just delivering the 4H pullback. Don’t blindly fight the 4H — wait for 15m to sweep SSL and flip back bullish near HTF demand.' };
    if (htf === 'Bearish' && ltf === 'Bullish')
      return { tag: 'COUNTER-TREND BOUNCE', tone: 'pill-warn', text: '15m bounce inside a 4H downtrend. Reduce expectations or wait for a sweep + bearish flip at HTF supply.' };
    if (htf === 'Range' && ltf === 'Range')
      return { tag: 'STAND ASIDE (PASS)', tone: 'pill-warn', text: 'Both layers stuck in chop. Avoid the middle — passing protects expectancy.' };
    return { tag: 'RANGE EDGE PLAY ONLY', tone: '', text: `HTF is ranging while LTF pushes ${ltf.toLowerCase()}. Wait strictly for range-edge sweeps rather than chasing mid-box breakouts.` };
  })();

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part V · Chapter 20
          </div>
          <h1>Top-Down Multi-Timeframe Analysis</h1>
          <p className="chapter-lead">
            Align HTF narrative with LTF triggers — then practice zero-leak <strong>MTF Peek</strong> inside Chart Sandbox Replay.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try MTF Peek Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Compass size={15} /> 1. Conflict Matrix
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH20_GUIDE} nextLabel="Open 1. Conflict Matrix" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'Set HTF = Bullish and LTF = Bearish — read why fighting the 4H chart gets beginners trapped.',
              'Switch both to Range — notice the smartest action is Pass.',
              'Click "Try MTF Peek Live" above to inspect live synced 1H/4H bars during Replay!',
            ]}
          />
          <div className="panel panel-pad">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 18 }}>
              <div>
                <div className="stat-label" style={{ marginBottom: 6 }}>HTF Bias (4H / 1H)</div>
                <div className="segmented">
                  {(['Bullish', 'Bearish', 'Range'] as Bias[]).map((b) => (
                    <button key={b} type="button" className={`seg-btn ${htf === b ? 'active' : ''}`} onClick={() => setHtf(b)}>{b}</button>
                  ))}
                </div>
              </div>
              <div>
                <div className="stat-label" style={{ marginBottom: 6 }}>LTF Structure (15m / 5m)</div>
                <div className="segmented">
                  {(['Bullish', 'Bearish', 'Range'] as Bias[]).map((b) => (
                    <button key={b} type="button" className={`seg-btn ${ltf === b ? 'active' : ''}`} onClick={() => setLtf(b)}>{b}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="feedback-line" style={{ marginTop: 0, padding: '14px 16px' }}>
              <div style={{ marginBottom: 6 }}>
                <span className={`pill mono ${matrix.tone}`}>{matrix.tag}</span>
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--text)' }}>{matrix.text}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 20 Checkpoint Quiz"
          subtitle="Lock down HTF/LTF conflict discipline"
          questions={CH20_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 21 (AMD)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
