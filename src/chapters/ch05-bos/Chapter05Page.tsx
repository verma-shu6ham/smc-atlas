import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, GitBranch } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH05_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH05_QUIZ: QuizQuestion[] = [
  {
    id: 'c5q1',
    prompt: 'In an uptrend, what defines a Bullish Break of Structure (BOS)?',
    options: [
      'Price dropping below the previous Higher Low',
      'Price breaking above the previous Higher High (trend continuation)',
      'Two sideways Doji candles',
    ],
    correctIndex: 1,
    explanation: 'A BOS continues the CURRENT trend direction — pushing through the prior HH in an uptrend or prior LL in a downtrend.',
  },
  {
    id: 'c5q2',
    prompt: 'Why do most disciplined SMC traders prefer the Body Close rule over the Wick Break rule for BOS?',
    options: [
      'It filters out fakeout spikes and liquidity sweep wicks that close back inside',
      'It removes all losing trades permanently',
      'Wicks are illegal on candlesticks',
    ],
    correctIndex: 0,
    explanation: 'A wick can poke past a level purely to trigger stops and reverse instantly. Waiting for a full body close proves acceptance beyond the level.',
  },
  {
    id: 'c5q3',
    prompt: 'A candle spikes ₹20 above a prior high and closes ₹15 back BELOW that high with a huge upper wick. Under the Body Close rule, what is it?',
    options: ['Confirmed Bullish BOS', 'Not a BOS yet — looks more like a liquidity sweep / rejection'],
    correctIndex: 1,
    explanation: 'Closing back inside means sellers rejected higher prices — no body-close acceptance occurred.',
  },
  {
    id: 'c5q4',
    prompt: 'Which BOS carries higher conviction?',
    options: [
      'A tiny 1-tick close on slow overlapping bars that drifts right back',
      'A strong full-bodied Displacement close with smooth follow-through',
    ],
    correctIndex: 1,
    explanation: 'Strong momentum and follow-through prove real participation backed the break.',
  },
  {
    id: 'c5q5',
    prompt: 'Where can you test toggling Body Close vs. Wick Break on live BTC or NIFTY charts in this app?',
    options: ['Chart Sandbox → Ch. 5 · Break of Structure', 'Roadmap only'],
    correctIndex: 0,
    explanation: 'Turn on Ch. 5 · Break of Structure in the Chart Sandbox to compare Close vs. Wick lines live.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
  onOpenSandbox: () => void;
}

export function Chapter05Page({ progress, onSaveProgress, onNextChapter, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [rule, setRule] = useState<'close' | 'wick'>('close');
  const [caseType, setCaseType] = useState<'sweep' | 'clean'>('sweep');

  const isConfirmed = caseType === 'clean' || rule === 'wick';

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part II · Chapter 05
          </div>
          <h1>Break of Structure (BOS)</h1>
          <p className="chapter-lead">
            Master trend continuation breaks — and compare the <strong>Body Close</strong> vs. <strong>Wick Break</strong> rule on identical candles.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try BOS Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <GitBranch size={15} /> 1. Close vs. Wick Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH05_GUIDE} nextLabel="Open 1. Close vs. Wick Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <>
          <TryThisCard
            steps={[
              'Keep "Wick Poke Only" selected and toggle between "Body Close Rule" and "Wick Break Rule" — watch the verdict flip!',
              'Notice why traders using Wick Break get tricked into buying right before the red reversal candle drops.',
              'Switch to "Full Body Expansion" to see what a textbook high-conviction BOS looks like under BOTH rules.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">BOS Confirmation Simulator</div>
                <div className="panel-sub">Same exact prior High (105.0) — toggle your rule to see what counts</div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <div className="segmented">
                  <button type="button" className={`seg-btn ${caseType === 'sweep' ? 'active' : ''}`} onClick={() => setCaseType('sweep')}>
                    Wick Poke Only
                  </button>
                  <button type="button" className={`seg-btn ${caseType === 'clean' ? 'active' : ''}`} onClick={() => setCaseType('clean')}>
                    Full Body Expansion
                  </button>
                </div>
                <div className="segmented">
                  <button type="button" className={`seg-btn ${rule === 'close' ? 'active' : ''}`} onClick={() => setRule('close')}>
                    Body Close Rule
                  </button>
                  <button type="button" className={`seg-btn ${rule === 'wick' ? 'active' : ''}`} onClick={() => setRule('wick')}>
                    Wick Break Rule
                  </button>
                </div>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 600 230" style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block', maxHeight: 260 }}>
                <line x1={120} y1={90} x2={520} y2={90} stroke={isConfirmed ? 'var(--bull)' : 'var(--accent)'} strokeWidth={1.8} strokeDasharray={isConfirmed ? undefined : '5 4'} />
                <text x={524} y={94} fill={isConfirmed ? 'var(--bull)' : 'var(--accent)'} fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700">
                  {isConfirmed ? 'BOS' : 'High 105'}
                </text>

                {/* Build-up + High at x=150 */}
                {[
                  [60, 170, 150, 185, 154, 'var(--bull)'],
                  [105, 154, 118, 160, 122, 'var(--bull)'],
                  [150, 122, 90, 134, 130, 'var(--bear)'],
                  [195, 130, 126, 168, 162, 'var(--bear)'],
                  [240, 162, 144, 170, 148, 'var(--bull)'],
                  [285, 148, 112, 152, 118, 'var(--bull)'],
                ].map(([cx, o, h, l, c, col]) => (
                  <g key={String(cx)}>
                    <line x1={cx} y1={h} x2={cx} y2={l} stroke={String(col)} strokeWidth={2.5} />
                    <rect x={Number(cx) - 10} y={Math.min(Number(o), Number(c))} width={20} height={Math.max(4, Math.abs(Number(o) - Number(c)))} fill={String(col)} rx={3} />
                  </g>
                ))}

                {/* Test candle at x=340 */}
                {caseType === 'sweep' ? (
                  <g>
                    <line x1={340} y1={42} x2={340} y2={132} stroke="var(--bear)" strokeWidth={2.8} />
                    <rect x={330} y={102} width={20} height={22} fill="var(--bear)" rx={3} />
                    <line x1={395} y1={116} x2={395} y2={168} stroke="var(--bear)" strokeWidth={2.5} />
                    <rect x={385} y={120} width={20} height={44} fill="var(--bear)" rx={3} />
                    <line x1={450} y1={156} x2={450} y2={204} stroke="var(--bear)" strokeWidth={2.5} />
                    <rect x={440} y={162} width={20} height={36} fill="var(--bear)" rx={3} />
                    <circle cx={340} cy={42} r={5} fill="var(--accent)" />
                    <text x={352} y={46} fill="var(--accent)" fontSize="11" fontWeight="700">Wick spiked past, closed BELOW</text>
                  </g>
                ) : (
                  <g>
                    <line x1={340} y1={52} x2={340} y2={122} stroke="var(--bull)" strokeWidth={2.8} />
                    <rect x={330} y={56} width={20} height={62} fill="var(--bull)" rx={3} />
                    <line x1={395} y1={34} x2={395} y2={68} stroke="var(--bull)" strokeWidth={2.5} />
                    <rect x={385} y={38} width={20} height={26} fill="var(--bull)" rx={3} />
                    <line x1={450} y1={24} x2={450} y2={52} stroke="var(--bull)" strokeWidth={2.5} />
                    <rect x={440} y={28} width={20} height={20} fill="var(--bull)" rx={3} />
                    <text x={356} y={68} fill="var(--bull)" fontSize="11" fontWeight="700">Strong body closed ABOVE</text>
                  </g>
                )}
              </svg>
            </div>

            <div style={{ padding: '15px 18px', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div style={{ maxWidth: 640 }}>
                <strong style={{ fontSize: 14 }}>
                  {caseType === 'sweep' && rule === 'close' && 'Not a BOS — Protected from a Trap!'}
                  {caseType === 'sweep' && rule === 'wick' && 'Triggered Early BOS — Trapped by a Sweep!'}
                  {caseType === 'clean' && 'Valid Bullish BOS Confirmed!'}
                </strong>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                  {caseType === 'sweep' && rule === 'close' && 'Because Close stayed beneath 105.0, the Body Close rule refuses to call it a breakout — saving you from buying the exact top.'}
                  {caseType === 'sweep' && rule === 'wick' && 'Under the aggressive Wick Break rule, that single spike fired a BOS signal — right before sellers dumped price downward.'}
                  {caseType === 'clean' && 'Full-bodied Displacement closed decisively above 105.0 and followed through smoothly — valid under both rules.'}
                </p>
              </div>
              <span className={`pill ${caseType === 'clean' ? 'pill-live' : rule === 'close' ? 'pill-warn' : 'pill-bear'}`}>
                {isConfirmed ? 'Flagged as BOS' : 'No BOS'}
              </span>
            </div>
          </div>
        </>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 5 Checkpoint Quiz"
          subtitle="Lock down BOS continuation rules before moving to CHoCH"
          questions={CH05_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 6 (CHoCH)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
