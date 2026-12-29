import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, Percent } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH17_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH17_QUIZ: QuizQuestion[] = [
  {
    id: 'c17q1',
    prompt: 'A bullish dealing range runs from Swing Low 100 to Swing High 140. Which price zone counts as Discount?',
    options: [
      'Above 120 (120–140)',
      'Below 120 (100–120)',
      'Only above 135 near the breakout high',
    ],
    correctIndex: 1,
    explanation: '50% Equilibrium = (100 + 140) ÷ 2 = 120. Everything below 120 sits in Discount for longs.',
  },
  {
    id: 'c17q2',
    prompt: 'Why does buying inside Discount (below 50%) usually improve trade expectancy compared to buying in Premium?',
    options: [
      'It places you closer to invalidation (Swing Low) with more distance left toward the opposing BSL target (Swing High)',
      'Prices below 50% are legally prevented from dropping further',
      'Brokerage fees drop to zero inside Discount zones',
    ],
    correctIndex: 0,
    explanation: 'Buying cheaper naturally widens Reward-to-Risk relative to the same structural invalidation and target.',
  },
  {
    id: 'c17q3',
    prompt: 'In a bullish range from 100 to 200, where does the Optimal Trade Entry (OTE: 62%–79% retracement down from 200) sit?',
    options: ['162 – 179', '121 – 138', '100 – 105'],
    correctIndex: 1,
    explanation: 'Retracing 62%–79% down from 200 brings price down to 138 → 121 (deep inside Discount).',
  },
  {
    id: 'c17q4',
    prompt: 'You wait strictly for OTE Discount inside a roaring uptrend, yet price only pulls back 30% and breaks out to new highs without filling you. What is the honest takeaway?',
    options: [
      'PD Zones are completely broken and you should buy every 99% high immediately',
      'Strong momentum sometimes never revisits Discount — accept missed shallow moves as the normal cost of disciplined R:R filtering',
      'Redraw the Fibonacci from a random 1-minute candle until it touches price',
    ],
    correctIndex: 1,
    explanation: 'Every filter trades occasional missed runners for cleaner fill prices.',
  },
  {
    id: 'c17q5',
    prompt: 'In a BEARISH range from Swing High 200 down to Swing Low 100, where are SMC shorts favored?',
    options: [
      'In Discount (100–145), chasing breakdowns near the low',
      'In Premium (above 150 Equilibrium), ideally aligning with an OB/FVG & internal sweep',
      'Exactly at 100.1 right above Equal Lows',
    ],
    correctIndex: 1,
    explanation: 'In downtrends, sell expensive rallies inside Premium — target SSL down in Discount.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter17Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [trend, setTrend] = useState<'bull' | 'bear'>('bull');
  const [low, setLow] = useState(100);
  const [high, setHigh] = useState(200);
  const [probePct, setProbePct] = useState(70); // 0 = extreme end, 100 = origin

  const safeHigh = Math.max(low + 10, high);
  const range = safeHigh - low;
  const eq = low + range * 0.5;
  const oteNear = trend === 'bull' ? safeHigh - range * 0.62 : low + range * 0.62;
  const oteDeep = trend === 'bull' ? safeHigh - range * 0.79 : low + range * 0.79;
  const probePrice = trend === 'bull' ? safeHigh - range * (probePct / 100) : low + range * (probePct / 100);
  const inFavored = probePct > 50;
  const inOte = probePct >= 62 && probePct <= 79;

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part IV · Chapter 17
          </div>
          <h1>Premium, Discount &amp; Equilibrium</h1>
          <p className="chapter-lead">
            Check price value before clicking Buy or Sell — map 50% Equilibrium and the 62%–79% OTE pocket live.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Percent size={15} /> 1. Dealing Range &amp; OTE Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH17_GUIDE} nextLabel="Open 1. Dealing Range & OTE Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'Slide "Pullback Depth" from 20% (expensive chase) down to 70% — watch the status flip from AVOID to DISCOUNT · OTE.',
              'Switch to "Bearish Leg" to see Premium (above 50%) become the favored selling half.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Interactive Dealing Range Calculator</div>
                <div className="panel-sub">Range {low} → {safeHigh} · Eq 50% = {eq.toFixed(1)}</div>
              </div>
              <div className="segmented">
                <button type="button" className={`seg-btn ${trend === 'bull' ? 'active' : ''}`} onClick={() => setTrend('bull')}>Bullish Leg</button>
                <button type="button" className={`seg-btn ${trend === 'bear' ? 'active' : ''}`} onClick={() => setTrend('bear')}>Bearish Leg</button>
              </div>
            </div>

            <div style={{ padding: '14px 16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14, borderBottom: '1px solid var(--border)' }}>
              <label className="ticket-field">
                Swing Low
                <input className="ticket-input mono" type="number" value={low} onChange={(e) => setLow(Number(e.target.value))} />
              </label>
              <label className="ticket-field">
                Swing High
                <input className="ticket-input mono" type="number" value={safeHigh} onChange={(e) => setHigh(Number(e.target.value))} />
              </label>
              <div className="slider-item">
                <label>
                  <span>Pullback Depth</span>
                  <span className="mono" style={{ color: inOte ? 'var(--bull)' : 'var(--accent)', fontWeight: 600 }}>
                    {probePct}% ({probePrice.toFixed(1)})
                  </span>
                </label>
                <input type="range" min={5} max={95} step={1} value={probePct} onChange={(e) => setProbePct(Number(e.target.value))} />
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)' }}>
              <svg viewBox="0 0 600 240" style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 260 }}>
                {/* Premium top half */}
                <rect x={60} y={24} width={480} height={96} fill="var(--bear-soft)" opacity={0.85} />
                <text x={72} y={44} fill="var(--bear)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">
                  PREMIUM (&gt; 50%) — {trend === 'bear' ? 'Favored for Shorts' : 'Expensive (Avoid Chasing Buys)'}
                </text>

                {/* Discount bottom half */}
                <rect x={60} y={120} width={480} height={96} fill="var(--bull-soft)" opacity={0.85} />
                <text x={72} y={206} fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">
                  DISCOUNT (&lt; 50%) — {trend === 'bull' ? 'Favored for Longs' : 'Cheap (Avoid Chasing Shorts)'}
                </text>

                {/* OTE Band */}
                <rect
                  x={60}
                  y={trend === 'bull' ? 24 + 192 * 0.62 : 24 + 192 * 0.21}
                  width={480}
                  height={192 * 0.17}
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeDasharray="4 3"
                />
                <text
                  x={530}
                  y={trend === 'bull' ? 24 + 192 * 0.715 : 24 + 192 * 0.305}
                  textAnchor="end"
                  fill="var(--accent)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                  fontWeight="700"
                >
                  OTE 62%–79% ({Math.min(oteNear, oteDeep).toFixed(1)}–{Math.max(oteNear, oteDeep).toFixed(1)})
                </text>

                {/* Equilibrium 50% line */}
                <line x1={60} x2={540} y1={120} y2={120} stroke="var(--text-secondary)" strokeWidth={1.5} strokeDasharray="5 4" />
                <text x={530} y={114} textAnchor="end" fill="var(--text)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700">
                  50% EQ · {eq.toFixed(1)}
                </text>

                {/* Bounds */}
                <text x={54} y={28} textAnchor="end" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">{safeHigh}</text>
                <text x={54} y={216} textAnchor="end" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">{low}</text>

                {/* Live Probe dot */}
                {(() => {
                  const py = trend === 'bull' ? 24 + 192 * (probePct / 100) : 216 - 192 * (probePct / 100);
                  return (
                    <g>
                      <line x1={60} x2={540} y1={py} y2={py} stroke={inFavored ? 'var(--bull)' : 'var(--bear)'} strokeWidth={1.8} />
                      <circle cx={300} cy={py} r={6} fill={inOte ? 'var(--accent)' : inFavored ? 'var(--bull)' : 'var(--bear)'} />
                    </g>
                  );
                })()}
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12 }}>
                <span className="mono" style={{ color: 'var(--text-muted)' }}>
                  Test Price: <strong style={{ color: 'var(--text)' }}>{probePrice.toFixed(1)}</strong>
                </span>
                <span className={`pill mono ${inOte ? 'pill-live' : inFavored ? 'pill-warn' : 'pill-bear'}`}>
                  {inOte
                    ? 'IN OTE POCKET (62%–79%)'
                    : inFavored
                    ? trend === 'bull'
                      ? 'DISCOUNT (Favored)'
                      : 'PREMIUM (Favored)'
                    : trend === 'bull'
                    ? 'PREMIUM (Expensive Buy)'
                    : 'DISCOUNT (Cheap Short)'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 17 Checkpoint Quiz"
          subtitle="Complete all of Part IV — POIs!"
          questions={CH17_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 18 (Sessions)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
