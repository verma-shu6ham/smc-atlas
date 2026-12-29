import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, Flame, XCircle } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH12_GUIDE } from './guide';

type Tab = 'guide' | 'drill' | 'quiz';

const SWEEP_DRILLS = [
  {
    id: 'swd1',
    title: 'Case 1 of 3 — Above Equal Highs (105)',
    desc: 'Price spikes to 109.4 above EQH (105), leaves a massive upper wick, and CLOSES back down at 103.6. What happened?',
    answer: 'sweep' as const,
    explanation: 'Wick rejected sharply and the Body closed BACK INSIDE below 105 — textbook BSL Liquidity Sweep!',
    levelY: 100,
    candle: { o: 104, h: 40, l: 132, c: 124, col: 'var(--bear)' },
  },
  {
    id: 'swd2',
    title: 'Case 2 of 3 — Breaking Above Resistance (105)',
    desc: 'A huge green candle opens at 103, rockets past 105 with barely any upper wick, CLOSES at 111.5, and the next bar holds above 110.',
    answer: 'run' as const,
    explanation: 'Full-bodied acceptance and follow-through beyond 105 = Liquidity RUN (genuine expansion). Do NOT blindly short this!',
    levelY: 120,
    candle: { o: 140, h: 44, l: 146, c: 50, col: 'var(--bull)' },
  },
  {
    id: 'swd3',
    title: 'Case 3 of 3 — Below Asian Low (98)',
    desc: 'Price dumps quickly below 98 to 94.5, immediately snaps up, leaving an ~85% lower wick closing at 99.1.',
    answer: 'sweep' as const,
    explanation: 'Quick spike below SSL + strong wick rejection + close back above 98 = textbook SSL Liquidity Sweep!',
    levelY: 112,
    candle: { o: 104, h: 90, l: 186, c: 94, col: 'var(--bull)' },
  },
];

const CH12_QUIZ: QuizQuestion[] = [
  {
    id: 'c12q1',
    prompt: 'On a candle that breaches a prior Equal High, what is the cleanest objective clue separating a Liquidity Sweep from a Liquidity Run?',
    options: [
      'A high tick count alone proves it was a rejection sweep',
      'Whether the candle closes back inside the level leaving a wick (Sweep) vs. closes and holds decisively beyond it (Run)',
      'Whether the candle body is slightly green instead of slightly red',
      'Whether the breach happened exactly on the first candle of the hour',
    ],
    correctIndex: 1,
    explanation: 'Wick breach + body close back inside = rejection/sweep behavior. Decisive body close + follow-through outside = acceptance / Liquidity Run.',
  },
  {
    id: 'c12q2',
    prompt: 'A large full-bodied green candle closes solidly above EQH and the next two candles hold completely above the broken level. What is the mistake here?',
    options: [
      'Marking the breakout as possible bullish acceptance and waiting for a pullback',
      'Assuming every poke above EQH is a trap and immediately shorting directly against expanding momentum',
      'Checking the Higher Timeframe to see if price is breaking out of a multi-day range',
    ],
    correctIndex: 1,
    explanation: 'Blindly fading strong body-close acceptance gets traders run over during genuine Liquidity Runs. Wait for rejection + reversal evidence.',
  },
  {
    id: 'c12q3',
    prompt: 'Which Liquidity Sweep setup generally carries cleaner odds than fading every intraday spike?',
    options: [
      'Fading every 1-minute spike against a strong 4H impulse trend',
      'Sweeping an internal pullback low in alignment with the Higher-Timeframe bullish trend',
      'Shorting the first break of multi-month highs before a single candle closes back inside',
    ],
    correctIndex: 1,
    explanation: 'Higher-timeframe context beats isolated candle patterns — sweeping internal liquidity with HTF trend aligns stops cleared with institutional flow.',
  },
  {
    id: 'c12q4',
    prompt: 'Immediately after a clean SSL sweep below range lows, what follow-through confirms sellers failed and buyers took control?',
    options: [
      'Slow, overlapping doji candles grinding right on top of the swept low',
      'A sharp bullish displacement leg away from the low, ideally breaking an internal high (CHoCH/MSS)',
      'Price closing even lower on the very next bar with full body',
    ],
    correctIndex: 1,
    explanation: 'A wick alone can be just a pause before continuation. Aggressive opposite displacement confirms absorption actually flipped control.',
  },
  {
    id: 'c12q5',
    prompt: 'You enter a textbook SSL sweep + LTF CHoCH with 1% risk, and the very next news candle slices straight through your stop-loss. What should you conclude?',
    options: [
      'The sweep rule is broken forever and stops should be widened until price returns',
      'You should double your size on the next sweep immediately to win back the loss',
      'Even valid high-context sweeps fail a meaningful % of the time — risk caps and multi-trade samples matter more than any single outcome',
    ],
    correctIndex: 2,
    explanation: 'Honest trading accepts loss rate as normal. Never widen stops or revenge-size after a valid sweep fails; judge setups over 30–50+ trades.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function Chapter12Page({ progress, onSaveProgress, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<'sweep' | 'run' | null>(null);
  const [passed, setPassed] = useState<Record<string, boolean>>({});

  const d = SWEEP_DRILLS[idx];
  const passCount = Object.keys(passed).length;

  const choose = (ans: 'sweep' | 'run') => {
    setPicked(ans);
    if (ans === d.answer) setPassed((prev) => ({ ...prev, [d.id]: true }));
  };

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part III · Chapter 12
          </div>
          <h1>Liquidity Sweeps vs. Runs vs. Breakouts</h1>
          <p className="chapter-lead">
            Master the exact difference between a stop-hunt rejection and real expansion — and finish Part III with the live <strong>Liquidity Sweeps</strong> detector.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try Sweeps Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'drill'} className={`tab-btn ${tab === 'drill' ? 'active' : ''}`} onClick={() => setTab('drill')}>
          <Flame size={15} /> 1. Sweep vs. Run Drill
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH12_GUIDE} nextLabel="Open 1. Sweep vs. Run Drill" onStartLab={() => setTab('drill')} />}

      {tab === 'drill' && (
        <>
          <TryThisCard
            steps={[
              'Check ONLY where the thick candle Body CLOSED compared to the dashed gold line.',
              'Closed back inside with a sharp wick = SWEEP. Closed & held outside = RUN.',
              'Pass all 3 cases below, then test Ch. 12 · Liquidity Sweeps in the Chart Sandbox!',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">{d.title}</div>
                <div className="panel-sub">Classify this candle honestly before checking</div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="pill mono">Passed {passCount}/{SWEEP_DRILLS.length}</span>
                <button type="button" className="btn btn-sm" onClick={() => { setPicked(null); setIdx((i) => (i + 1) % SWEEP_DRILLS.length); }}>
                  Next <ArrowRight size={13} />
                </button>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 460 210" style={{ width: '100%', minWidth: 340, height: 'auto', display: 'block', maxHeight: 230 }}>
                <line x1={30} y1={d.levelY} x2={430} y2={d.levelY} stroke="var(--accent)" strokeWidth={1.8} strokeDasharray="5 4" />
                <text x={426} y={d.levelY - 8} textAnchor="end" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">
                  Liquidity Pool Line
                </text>
                {/* Context candles (above Asian Low for SSL sweep, below level for BSL cases) */}
                {d.id === 'swd3' ? (
                  <>
                    <line x1={120} y1={d.levelY - 52} x2={120} y2={d.levelY - 8} stroke="var(--text-muted)" strokeWidth={2.5} />
                    <rect x={110} y={d.levelY - 42} width={20} height={24} fill="var(--text-muted)" rx={3} opacity={0.5} />
                    <line x1={170} y1={d.levelY - 42} x2={170} y2={d.levelY - 4} stroke="var(--text-muted)" strokeWidth={2.5} />
                    <rect x={160} y={d.levelY - 34} width={20} height={22} fill="var(--text-muted)" rx={3} opacity={0.5} />
                  </>
                ) : (
                  <>
                    <line x1={120} y1={d.levelY + 8} x2={120} y2={d.levelY + 52} stroke="var(--text-muted)" strokeWidth={2.5} />
                    <rect x={110} y={d.levelY + 18} width={20} height={24} fill="var(--text-muted)" rx={3} opacity={0.5} />
                    <line x1={170} y1={d.levelY + 4} x2={170} y2={d.levelY + 42} stroke="var(--text-muted)" strokeWidth={2.5} />
                    <rect x={160} y={d.levelY + 12} width={20} height={22} fill="var(--text-muted)" rx={3} opacity={0.5} />
                  </>
                )}

                {/* Featured decision candle */}
                <line x1={230} y1={d.candle.h} x2={230} y2={d.candle.l} stroke={d.candle.col} strokeWidth={3.5} strokeLinecap="round" />
                <rect
                  x={214}
                  y={Math.min(d.candle.o, d.candle.c)}
                  width={32}
                  height={Math.max(6, Math.abs(d.candle.o - d.candle.c))}
                  fill={d.candle.col}
                  rx={4}
                />
                {d.id === 'swd2' && (
                  <>
                    <line x1={286} y1={32} x2={286} y2={68} stroke="var(--bull)" strokeWidth={2.5} strokeLinecap="round" />
                    <rect x={274} y={38} width={24} height={22} fill="var(--bull)" rx={3} opacity={0.82} />
                    <text x={286} y={198} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
                      Hold
                    </text>
                  </>
                )}
                <text x={230} y={198} textAnchor="middle" fill="var(--text-secondary)" fontSize="11" fontFamily="var(--font-mono)">
                  Decision Bar
                </text>
              </svg>
            </div>

            <div className="panel-pad">
              <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 14 }}>{d.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  className="btn"
                  style={picked === 'sweep' && d.answer === 'sweep' ? { background: 'var(--bull)', borderColor: 'var(--bull)', color: '#fff' } : undefined}
                  onClick={() => choose('sweep')}
                >
                  Liquidity Sweep (Grab)
                </button>
                <button
                  type="button"
                  className="btn"
                  style={picked === 'run' && d.answer === 'run' ? { background: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--accent-ink)' } : undefined}
                  onClick={() => choose('run')}
                >
                  Liquidity Run (Expansion)
                </button>
              </div>

              {picked && (
                <div className={`feedback-line ${picked === d.answer ? 'ok' : 'err'}`} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  {picked === d.answer ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--bull)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={16} style={{ color: 'var(--bear)', flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>
                    <strong>{picked === d.answer ? 'Spot on! ' : `Actually a ${d.answer.toUpperCase()}: `}</strong>
                    {d.explanation}
                  </span>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 12 Checkpoint Quiz"
          subtitle="Complete all of Part III — Liquidity!"
          questions={CH12_QUIZ}
          progress={progress}
          drillsPassed={passCount}
          nextLabel="Test EQH/EQL & Sweeps Live"
          onFinish={onSaveProgress}
          onNext={onOpenSandbox}
        />
      )}
    </div>
  );
}
