import { ArrowRight, BookOpen, CandlestickChart, CheckCircle2 } from 'lucide-react';
import { CHAPTERS, PARTS } from '../chapters/registry';
import type { AppState } from '../types/curriculum';

interface Props {
  state: AppState;
  onNavigate: (view: string) => void;
}

export function HomePage({ state, onNavigate }: Props) {
  const activeCount = CHAPTERS.filter((c) => c.status === 'active').length;
  const completedCount = Object.values(state.progress).filter((p) => p.completed).length;
  const nextPending = CHAPTERS.find((c) => c.status === 'active' && !state.progress[c.id]?.completed);
  const nextTarget = nextPending
    ? { id: nextPending.id, label: `Continue: Chapter ${nextPending.number}` }
    : { id: 'sandbox', label: 'Practice in Chart Sandbox' };
  const partsDone = PARTS.filter((part) => {
    const chs = CHAPTERS.filter((c) => c.part === part.number);
    return chs.length > 0 && chs.every((c) => state.progress[c.id]?.completed);
  }).length;

  return (
    <div>
      {/* Editorial Hero */}
      <section className="hero">
        <div>
          <div className="hero-eyebrow">Visual Price Action Workbook · v0.8.3 · All 26 Chapters Live</div>
          <h1>Learn Smart Money Concepts by seeing, not memorizing.</h1>
          <p className="hero-copy">
            One slow chapter at a time. Real Coinbase history, IST/UTC sessions, honest Displacement / FVG / OB detectors (with failed zones visible), zero-leak MTF Peek, Risk Math, Backtest Stats, and Baseline Critique.
          </p>
          <div className="hero-actions">
            <button
              id="hero-open-ch01"
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate(nextTarget.id)}
            >
              <BookOpen size={15} />
              {nextTarget.label}
              <ArrowRight size={14} />
            </button>
            <button
              id="hero-open-sandbox"
              type="button"
              className="btn"
              onClick={() => onNavigate('sandbox')}
            >
              <CandlestickChart size={15} />
              Open Chart Sandbox
            </button>
          </div>
        </div>

        {/* Clean editorial candlestick motif SVG (not a fake decorative bento card) */}
        <div className="panel" style={{ padding: '18px 16px 14px', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              BTC / USD · 15m · Pattern Motif
            </span>
            <span className="pill pill-warn" style={{ fontSize: 10.5, padding: '2px 7px' }}>
              EQH → Sweep
            </span>
          </div>
          <svg viewBox="0 0 320 156" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Liquidity sweep sequence illustration">
            <line x1={12} y1={46} x2={308} y2={46} stroke="var(--accent)" strokeWidth={1.2} strokeDasharray="4 3" opacity={0.8} />
            <text x={14} y={39} fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">
              Resting Liquidity (Stops)
            </text>
            {[
              [28, 96, 82, 108, 86, 'var(--bull)'],
              [54, 86, 56, 89, 60, 'var(--bull)'],
              [80, 60, 47, 74, 68, 'var(--bear)'],
              [106, 68, 66, 98, 92, 'var(--bear)'],
              [132, 92, 74, 96, 78, 'var(--bull)'],
              [158, 78, 46, 80, 52, 'var(--bull)'],
              [184, 52, 49, 72, 66, 'var(--bear)'],
              [210, 66, 16, 70, 62, 'var(--bear)'],
              [236, 62, 60, 108, 104, 'var(--bear)'],
              [262, 104, 100, 134, 128, 'var(--bear)'],
              [288, 128, 96, 132, 102, 'var(--bull)'],
            ].map(([cx, o, h, l, c, col]) => (
              <g key={String(cx)}>
                <line x1={cx} y1={h} x2={cx} y2={l} stroke={String(col)} strokeWidth={2.2} strokeLinecap="round" />
                <rect
                  x={Number(cx) - 7}
                  y={Math.min(Number(o), Number(c))}
                  width={14}
                  height={Math.max(3, Math.abs(Number(o) - Number(c)))}
                  fill={String(col)}
                  rx={2}
                />
              </g>
            ))}
            <circle cx={210} cy={16} r={4} fill="var(--accent)" />
            <text x={220} y={20} fill="var(--accent)" fontSize="10.5" fontWeight="700">
              Sweep
            </text>
          </svg>
        </div>
      </section>

      {/* Single Clean Progress Strip */}
      <div className="metrics-strip">
        <div className="metric-cell">
          <div className="metric-label">Book Progress</div>
          <div className="metric-value mono">{completedCount} / {CHAPTERS.length}</div>
          <div className="metric-note">{activeCount} interactive chapters live now</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Parts Completed</div>
          <div className="metric-value mono">{partsDone} / {PARTS.length}</div>
          <div className="metric-note">
            {partsDone === PARTS.length ? 'All 6 parts complete!' : 'Pass ≥80% quiz per chapter to complete'}
          </div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Replay Journal</div>
          <div className="metric-value mono">{(state.trades ?? []).length} trades</div>
          <div className="metric-note">{state.bookmarks.length} chart note(s) saved offline</div>
        </div>
      </div>

      {/* Six-Part Book Map */}
      <div className="section-head">
        <h2>Curriculum Map</h2>
        <button type="button" className="btn btn-sm btn-ghost" onClick={() => onNavigate('roadmap')}>
          View all 26 chapters <ArrowRight size={13} />
        </button>
      </div>

      <div className="parts-grid">
        {PARTS.map((part) => {
          const partChapters = CHAPTERS.filter((c) => c.part === part.number);
          const doneInPart = partChapters.filter((c) => state.progress[c.id]?.completed).length;
          const activeInPart = partChapters.filter((c) => c.status === 'active').length;

          return (
            <button
              key={part.number}
              type="button"
              className="part-tile"
              onClick={() =>
                onNavigate(
                  part.number === 1
                    ? 'ch01'
                    : part.number === 2
                    ? 'ch04'
                    : part.number === 3
                    ? 'ch09'
                    : part.number === 4
                    ? 'ch13'
                    : part.number === 5
                    ? 'ch18'
                    : part.number === 6
                    ? 'ch22'
                    : 'roadmap'
                )
              }
            >
              <div className="part-tile-top">
                <span>PART {part.roman}</span>
                <span>
                  {doneInPart}/{partChapters.length}
                </span>
              </div>
              <h3>{part.title}</h3>
              <p>{part.goal}</p>
              <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                {doneInPart > 0 ? (
                  <span className="pill pill-live" style={{ fontSize: 11 }}>
                    <CheckCircle2 size={11} /> {doneInPart} Done
                  </span>
                ) : activeInPart > 0 ? (
                  <span className="pill pill-warn" style={{ fontSize: 11 }}>
                    {activeInPart} Active Now
                  </span>
                ) : (
                  <span className="pill" style={{ fontSize: 11 }}>
                    {partChapters.length} Chapters Planned
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* How It Works */}
      <div className="steps-row">
        <div className="step-item">
          <div className="step-num">1</div>
          <div>
            <h4>Play With the Lab</h4>
            <p>Drag sliders, step timeframes, and break patterns visually until the logic feels obvious.</p>
          </div>
        </div>
        <div className="step-item">
          <div className="step-num">2</div>
          <div>
            <h4>Verify on Real Charts</h4>
            <p>Switch to BTC, ETH, SOL live feeds or Gold, EUR/USD, and NIFTY 50 snapshots in Replay mode.</p>
          </div>
        </div>
        <div className="step-item">
          <div className="step-num">3</div>
          <div>
            <h4>Unlock One Layer at a Time</h4>
            <p>Each completed chapter ships its own detector plugin — zero clutter before you’re ready.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
