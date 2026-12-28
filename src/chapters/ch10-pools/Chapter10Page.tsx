import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, Map } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH10_GUIDE } from './guide';

type Tab = 'guide' | 'atlas' | 'quiz';
type PoolType = 'eqhl' | 'pdh' | 'trendline' | 'session' | 'irlerl';

const POOL_INFO: Record<PoolType, { title: string; subtitle: string; note: string }> = {
  eqhl: {
    title: 'Equal Highs / Lows (EQH / EQL)',
    subtitle: 'Classic retail double-top and double-bottom levels',
    note: 'Because two swings rejected nearly the exact same price, millions of traders see "strong resistance/support" and stack massive stop clusters right outside the line.',
  },
  pdh: {
    title: 'Previous Day High / Low (PDH / PDL)',
    subtitle: 'Universal time-based institutional reference levels',
    note: 'Every intraday trader on Gold, EUR/USD, BTC, and NIFTY watches yesterday’s High and Low. Sweeping PDL in the morning often sparks an intraday rally toward PDH.',
  },
  trendline: {
    title: 'Trendline Liquidity',
    subtitle: 'Multiple clean diagonal touches act like sloped Equal Lows',
    note: 'Each touch draws fresh traders buying the line with stops tucked underneath. When that line finally snaps, a fast cascade clears all 3+ stop pockets at once.',
  },
  session: {
    title: 'Session Range (Asia → London Sweep)',
    subtitle: 'Asian box builds orders; London/NY frequently sweeps one edge',
    note: 'Quiet overnight ranges accumulate orders cleanly above and below. Look for London open sweeping one edge before launching the real day’s expansion.',
  },
  irlerl: {
    title: 'Internal vs. External Range Liquidity (IRL / ERL)',
    subtitle: 'How price swings inside a dealing range like a pendulum',
    note: 'After sweeping External stops (ERL) outside a major Swing High/Low, price often pulls back to rebalance Internal pools/FVGs (IRL) before pushing toward the opposite ERL.',
  },
};

const CH10_QUIZ: QuizQuestion[] = [
  {
    id: 'c10q1',
    prompt: 'Why do Equal Highs (EQH) usually hold a denser liquidity pool than a single isolated swing peak?',
    options: [
      'Because a second rejection confirms retail double-top sellers, stacking fresh short stops and breakout Buy Stops at the exact same level',
      'Because exchanges lock price strictly below double tops by rule',
      'Because Equal Highs automatically eliminate all breakout volume above them',
      'Because buyers refuse to place stop-losses near obvious chart levels',
    ],
    correctIndex: 0,
    explanation: 'Clean horizontal alignment draws repeated shorts and breakout traders to the same price zone, concentrating far more resting orders than one messy peak.',
  },
  {
    id: 'c10q2',
    prompt: 'Why do intraday traders monitor Previous Day High (PDH) and Previous Day Low (PDL) before looking for setups?',
    options: [
      'Because price must touch both PDH and PDL every single session without exception',
      'Because PDH/PDL only matter on the daily close and are ignored intraday',
      'Because they are universal time-based reference levels where overnight stops and breakout orders routinely cluster',
    ],
    correctIndex: 2,
    explanation: 'PDH/PDL (plus PWH/PWL) are watched globally across desks, making sweeps or clean acceptances beyond them high-attention inflection points.',
  },
  {
    id: 'c10q3',
    prompt: 'A clean rising trendline gets four neat touches, then snaps sharply downward in two red candles. What usually caused the sudden acceleration?',
    options: [
      'Every touch drew buyers who tucked stops directly beneath the diagonal line, creating a cascading chain of Market Sells once it broke',
      'Rising trendlines always accelerate sideways with zero stop orders',
      'Short sellers simultaneously closed positions for profit above the trendline',
      'Brokers halted Limit Sell orders until the trendline reformed',
    ],
    correctIndex: 0,
    explanation: 'Multi-touch trendlines act like sloped Equal Lows — once broken, stops placed beneath each higher low trigger back-to-back.',
  },
  {
    id: 'c10q4',
    prompt: 'In an active dealing range between a major Swing Low and Swing High, what separates External Range Liquidity (ERL) from Internal Range Liquidity (IRL)?',
    options: [
      'ERL is resting orders outside the major Swing High/Low; IRL is minor highs/lows and imbalances inside the range',
      'ERL only exists on 1-minute charts; IRL only exists on monthly charts',
      'IRL sits outside the range high/low; ERL sits inside the previous candle wick',
    ],
    correctIndex: 0,
    explanation: 'Price often swings between clearing External stops (outside range edges) and rebalancing Internal pools/inefficiencies (inside the range).',
  },
  {
    id: 'c10q5',
    prompt: 'A trader marks every single micro-high inside a tight Asian session range as an "EQH pool" and tries to fade every 2-tick poke. What is the real flaw?',
    options: [
      'Session ranges never accumulate liquidity on either boundary',
      'EQH/EQL needs clear separation and significance; tiny choppy micro-highs inside a range generate noisy low-quality signals',
      'You should only trade inside the dead center of the Asian box before London opens',
    ],
    correctIndex: 1,
    explanation: 'Match tolerance and swing significance matter — focus on clean, obvious highs/lows (like range edges or distinct swings), not every noisy tick inside chop.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
  onOpenSandbox: () => void;
}

export function Chapter10Page({ progress, onSaveProgress, onNextChapter, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [pool, setPool] = useState<PoolType>('eqhl');
  const info = POOL_INFO[pool];

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part III · Chapter 10
          </div>
          <h1>The Complete Map of Liquidity Pools</h1>
          <p className="chapter-lead">
            Explore all 5 classic liquidity magnets visually — then toggle <strong>Ch. 10 · EQH/EQL</strong> live inside the Chart Sandbox.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try EQH/EQL Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'atlas'} className={`tab-btn ${tab === 'atlas' ? 'active' : ''}`} onClick={() => setTab('atlas')}>
          <Map size={15} /> 1. Pool Atlas
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH10_GUIDE} nextLabel="Open 1. Pool Atlas" onStartLab={() => setTab('atlas')} />}

      {tab === 'atlas' && (
        <>
          <TryThisCard
            steps={[
              'Tap through all 5 pool types — notice they all share ONE pattern: neat, obvious lines where crowds hide stops.',
              'Pay special attention to "Trendline" and "IRL vs ERL" — those catch beginners off guard most often.',
              'Open Chart Sandbox afterwards to run the automatic EQH/EQL detector on real BTC or NIFTY candles.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">{info.title}</div>
                <div className="panel-sub">{info.subtitle}</div>
              </div>
            </div>

            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
              <div className="preset-row">
                {(
                  [
                    ['eqhl', 'EQH / EQL'],
                    ['pdh', 'PDH / PDL'],
                    ['trendline', 'Trendline'],
                    ['session', 'Session Box'],
                    ['irlerl', 'IRL vs. ERL'],
                  ] as [PoolType, string][]
                ).map(([id, label]) => (
                  <button key={id} type="button" className={`preset-chip ${pool === id ? 'active' : ''}`} onClick={() => setPool(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 640 230" style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block', maxHeight: 260 }}>
                {pool === 'eqhl' && (
                  <>
                    <line x1={80} y1={64} x2={560} y2={64} stroke="var(--accent)" strokeWidth={1.8} strokeDasharray="5 4" />
                    <text x={320} y={50} textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700">
                      EQH — Double Top Stops Stacked Above
                    </text>
                    <polyline points="42,175 140,66 230,152 330,66 430,162 505,34 590,192" fill="none" stroke="var(--text)" strokeWidth={2.6} strokeLinejoin="round" />
                    <circle cx={140} cy={66} r={5} fill="var(--accent)" />
                    <circle cx={330} cy={66} r={5} fill="var(--accent)" />
                    <circle cx={505} cy={34} r={5.5} fill="var(--bear)" />
                    <text x={505} y={22} textAnchor="middle" fill="var(--bear)" fontSize="11" fontWeight="700">Sweep & Drop!</text>
                  </>
                )}

                {pool === 'pdh' && (
                  <>
                    <rect x={44} y={52} width={286} height={134} fill="var(--surface-elevated)" stroke="var(--border-strong)" rx={6} />
                    <text x={187} y={40} textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)">Yesterday</text>
                    <text x={470} y={40} textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)">Today</text>
                    <line x1={44} y1={52} x2={590} y2={52} stroke="var(--bear)" strokeWidth={1.5} strokeDasharray="5 4" />
                    <text x={592} y={56} textAnchor="end" fill="var(--bear)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">PDH</text>
                    <line x1={44} y1={186} x2={590} y2={186} stroke="var(--bull)" strokeWidth={1.5} strokeDasharray="5 4" />
                    <text x={592} y={180} textAnchor="end" fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">PDL</text>
                    <polyline points="62,150 130,52 210,186 286,118 360,148 418,208 492,110 562,64" fill="none" stroke="var(--text)" strokeWidth={2.5} strokeLinejoin="round" />
                    <circle cx={418} cy={208} r={5.5} fill="var(--bull)" />
                    <text x={418} y={224} textAnchor="middle" fill="var(--bull)" fontSize="11" fontWeight="700">PDL Swept → Rally Toward PDH</text>
                  </>
                )}

                {pool === 'trendline' && (
                  <>
                    <line x1={60} y1={194} x2={460} y2={82} stroke="var(--accent)" strokeWidth={1.8} strokeDasharray="5 4" />
                    <polyline points="60,194 128,136 168,162 246,96 286,130 364,62 404,98 468,36 530,196 594,208" fill="none" stroke="var(--text)" strokeWidth={2.5} strokeLinejoin="round" />
                    {[[168, 162], [286, 130], [404, 98]].map(([x, y]) => (
                      <g key={x}>
                        <circle cx={x} cy={y} r={5} fill="var(--accent)" />
                        <text x={x} y={y + 18} textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="600">$</text>
                      </g>
                    ))}
                    <text x={515} y={145} fill="var(--bear)" fontSize="11.5" fontWeight="700">Cascade clears all stops</text>
                  </>
                )}

                {pool === 'session' && (
                  <>
                    <rect x={44} y={78} width={220} height={82} fill="var(--accent-soft)" stroke="var(--accent-border)" rx={6} />
                    <text x={154} y={66} textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">Asia Range (Builds Orders)</text>
                    <line x1={44} y1={78} x2={590} y2={78} stroke="var(--border-strong)" strokeDasharray="4 4" />
                    <line x1={44} y1={160} x2={590} y2={160} stroke="var(--border-strong)" strokeDasharray="4 4" />
                    <polyline points="60,126 102,84 148,154 202,88 250,148 310,192 380,96 476,42 580,32" fill="none" stroke="var(--text)" strokeWidth={2.5} strokeLinejoin="round" />
                    <circle cx={310} cy={192} r={5.5} fill="var(--bull)" />
                    <text x={310} y={212} textAnchor="middle" fill="var(--bull)" fontSize="11" fontWeight="700">London Sweeps Asia Low</text>
                    <text x={522} y={24} textAnchor="middle" fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)">NY Expansion ↑</text>
                  </>
                )}

                {pool === 'irlerl' && (
                  <>
                    <line x1={60} y1={42} x2={590} y2={42} stroke="var(--bear)" strokeWidth={1.6} strokeDasharray="5 4" />
                    <text x={66} y={32} fill="var(--bear)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">ERL — External High (Target)</text>
                    <line x1={60} y1={194} x2={590} y2={194} stroke="var(--bull)" strokeWidth={1.6} strokeDasharray="5 4" />
                    <text x={66} y={212} fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">ERL — External Low</text>
                    <rect x={230} y={120} width={180} height={30} fill="var(--accent-soft)" stroke="var(--accent-border)" rx={4} />
                    <text x={320} y={139} textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">IRL (Inside Range Zone)</text>
                    <polyline points="72,194 210,42 320,136 490,26 575,54" fill="none" stroke="var(--text)" strokeWidth={2.6} strokeLinejoin="round" />
                    <circle cx={320} cy={136} r={5} fill="var(--accent)" />
                    <circle cx={490} cy={26} r={5} fill="var(--bear)" />
                  </>
                )}
              </svg>
            </div>

            <div style={{ padding: '15px 18px', borderTop: '1px solid var(--border)' }}>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{info.note}</p>
            </div>
          </div>
        </>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 10 Checkpoint Quiz"
          subtitle="Check your mastery of the 5 major liquidity pools"
          questions={CH10_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 11 (Inducement)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
