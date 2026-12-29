import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, Layers } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH15_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const MOCK_OBS = [
  { id: 'ob1', label: 'OB #1', sweep: true, disp: true, fvg: true, outcome: 'Held (+2.8R)' },
  { id: 'ob2', label: 'OB #2', sweep: false, disp: false, fvg: false, outcome: 'Failed (xOB)' },
  { id: 'ob3', label: 'OB #3', sweep: true, disp: true, fvg: true, outcome: 'Failed (News xOB)' },
  { id: 'ob4', label: 'OB #4', sweep: false, disp: true, fvg: false, outcome: 'Failed (xOB)' },
  { id: 'ob5', label: 'OB #5', sweep: true, disp: true, fvg: false, outcome: 'Held (+1.9R)' },
  { id: 'ob6', label: 'OB #6', sweep: false, disp: true, fvg: true, outcome: 'Failed (IDM trap)' },
  { id: 'ob7', label: 'OB #7', sweep: true, disp: true, fvg: true, outcome: 'Held (+3.1R)' },
  { id: 'ob8', label: 'OB #8', sweep: false, disp: false, fvg: true, outcome: 'Failed (xOB)' },
  { id: 'ob9', label: 'OB #9', sweep: true, disp: false, fvg: false, outcome: 'Failed (xOB)' },
  { id: 'ob10', label: 'OB #10', sweep: false, disp: true, fvg: true, outcome: 'Held (+2.0R)' },
];

const CH15_QUIZ: QuizQuestion[] = [
  {
    id: 'c15q1',
    prompt: 'Why do randomly marked Order Blocks fail so frequently on intraday charts?',
    options: [
      'Because most lack prior liquidity sweeps, strong displacement, or HTF alignment — turning them into noise',
      'Because Order Blocks only work on monthly charts',
      'Because exchanges ban limit entries inside red candles',
    ],
    correctIndex: 0,
    explanation: 'An opposing candle alone means nothing without displacement, FVG imbalance, and meaningful liquidity context.',
  },
  {
    id: 'c15q2',
    prompt: 'Suppose an OB passes ALL three strict checks (Sweep + Displacement + FVG). What is the honest expectation?',
    options: [
      '100% guaranteed bounce — no stop-loss required',
      'Higher filtering quality, yet still fails regularly — always keep a hard stop beyond the OB',
      'It can never be tested more than once',
    ],
    correctIndex: 1,
    explanation: 'Even strict A+ OBs break during regime shifts and news events. Filtering improves odds; risk caps protect you.',
  },
  {
    id: 'c15q3',
    prompt: 'What is the main downside of over-refining a 4H Order Block down to a tiny 1-minute OB?',
    options: [
      'Missing many valid moves by a few ticks while dramatically inflating Fee Drag (in R)',
      'Wider stops and zero fee drag',
      'Guaranteed higher fill rate',
    ],
    correctIndex: 0,
    explanation: 'Hyper-tiny LTF stops look amazing in hindsight RR screenshots, yet miss fills constantly and magnify commissions.',
  },
  {
    id: 'c15q4',
    prompt: 'Why is a "fresh" (unmitigated) OB generally preferred over one that price has already bounced from three times?',
    options: [
      'Because each visit consumes resting limit orders, weakening the zone into potential liquidity',
      'Because repeated taps always make zones infinitely stronger',
      'Because fresh OBs cannot fail during news',
    ],
    correctIndex: 0,
    explanation: 'Support/OBs absorb finite liquidity — multiple retests often engineer Equal Lows right for a sweep.',
  },
  {
    id: 'c15q5',
    prompt: 'In the Chart Sandbox OB detector, what does an amber "xOB" box represent?',
    options: [
      'An unmitigated fresh high-probability OB',
      'An Order Block where price closed decisively through the far side, invalidating it',
      'An automatic Buy signal',
    ],
    correctIndex: 1,
    explanation: 'Honest mode keeps broken xOB boxes visible so you judge the real hit-rate instead of cherry-picked winners.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
  onOpenSandbox: () => void;
}

export function Chapter15Page({ progress, onSaveProgress, onNextChapter, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [reqSweep, setReqSweep] = useState(false);
  const [reqDisp, setReqDisp] = useState(false);
  const [reqFvg, setReqFvg] = useState(false);

  const visible = MOCK_OBS.filter(
    (o) => (!reqSweep || o.sweep) && (!reqDisp || o.disp) && (!reqFvg || o.fvg)
  );
  const heldCount = visible.filter((o) => o.outcome.startsWith('Held')).length;
  const hitRate = visible.length > 0 ? Math.round((heldCount / visible.length) * 100) : 0;

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part IV · Chapter 15
          </div>
          <h1>Order Blocks (OB) — Strict Filtering</h1>
          <p className="chapter-lead">
            See why most OBs fail and how strict validation cuts noise — while accepting that even filtered OBs still lose sometimes.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try Order Blocks Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Layers size={15} /> 1. Filter Rate Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH15_GUIDE} nextLabel="Open 1. Filter Rate Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'With ALL filters OFF, look at the raw pool of 10 Order Blocks — only 4 held (40% hit rate).',
              'Turn ON Sweep + Displacement + FVG one by one and watch low-quality boxes disappear.',
              'Notice OB #3 still FAILED on news even with all 3 filters — proving why hard Stop-Losses stay mandatory!',
            ]}
          />
          <div className="panel panel-pad">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div>
                <h3 className="panel-title">Illustrative 10-OB Validation Filter</h3>
                <p className="panel-sub">Teaching illustration (not live market backtest stats)</p>
              </div>
              <span className={`pill mono ${hitRate >= 60 ? 'pill-live' : 'pill-warn'}`}>
                {heldCount}/{visible.length} Held ({hitRate}%)
              </span>
            </div>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 14 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, cursor: 'pointer' }}>
                <input type="checkbox" checked={reqSweep} onChange={(e) => setReqSweep(e.target.checked)} />
                Require Prior Sweep
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, cursor: 'pointer' }}>
                <input type="checkbox" checked={reqDisp} onChange={(e) => setReqDisp(e.target.checked)} />
                Require Displacement
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, cursor: 'pointer' }}>
                <input type="checkbox" checked={reqFvg} onChange={(e) => setReqFvg(e.target.checked)} />
                Require FVG Left Behind
              </label>
            </div>

            <table className="data-table">
              <thead>
                <tr><th>Zone</th><th>Sweep</th><th>Disp</th><th>FVG</th><th>Outcome</th></tr>
              </thead>
              <tbody className="mono">
                {visible.map((o) => {
                  const held = o.outcome.startsWith('Held');
                  return (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 600 }}>{o.label}</td>
                      <td>{o.sweep ? '✓' : '—'}</td>
                      <td>{o.disp ? '✓' : '—'}</td>
                      <td>{o.fvg ? '✓' : '—'}</td>
                      <td style={{ color: held ? 'var(--bull)' : 'var(--bear)', fontWeight: 600 }}>{o.outcome}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 15 Checkpoint Quiz"
          subtitle="Verify your Order Block validation & honesty rules"
          questions={CH15_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 16 (Breakers)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
