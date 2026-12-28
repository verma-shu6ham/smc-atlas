import { useState } from 'react';
import type { OHLCV } from '../../types/market';
import { IMPULSE_COMPARISONS } from './data';

function measureLeg(bars: OHLCV[]) {
  const start = bars[0].open;
  const end = bars[bars.length - 1].close;
  const distance = Math.abs(end - start);
  const speed = distance / bars.length;

  let totalBody = 0;
  let totalRange = 0;
  let overlapCount = 0;

  for (let i = 0; i < bars.length; i++) {
    totalBody += Math.abs(bars[i].close - bars[i].open);
    totalRange += Math.max(bars[i].high - bars[i].low, 0.01);
    if (i > 0) {
      const overlap = Math.min(bars[i].high, bars[i - 1].high) - Math.max(bars[i].low, bars[i - 1].low);
      if (overlap > 0) overlapCount += overlap / Math.max(bars[i].high - bars[i].low, 0.01);
    }
  }

  return {
    distance: distance.toFixed(1),
    speed: speed.toFixed(2),
    avgBodyPct: Math.round((totalBody / Math.max(totalRange, 0.01)) * 100),
    overlapPct: Math.round((overlapCount / Math.max(1, bars.length - 1)) * 100),
  };
}

function MiniLegChart({ bars, label }: { bars: OHLCV[]; label: string }) {
  const minP = Math.min(...bars.map((b) => b.low)) - 1.5;
  const maxP = Math.max(...bars.map((b) => b.high)) + 1.5;
  const W = 280;
  const H = 148;
  const stepX = (W - 28) / bars.length;
  const y = (p: number) => 16 + ((maxP - p) / (maxP - minP)) * (H - 36);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label={label}>
      {bars.map((b, i) => {
        const cx = 14 + stepX * (i + 0.5);
        const col = b.close >= b.open ? 'var(--bull)' : 'var(--bear)';
        const top = y(Math.max(b.open, b.close));
        const bot = y(Math.min(b.open, b.close));
        return (
          <g key={b.time}>
            <line x1={cx} y1={y(b.high)} x2={cx} y2={y(b.low)} stroke={col} strokeWidth={2.2} strokeLinecap="round" />
            <rect x={cx - Math.min(12, stepX * 0.3)} y={top} width={Math.min(24, stepX * 0.6)} height={Math.max(3, bot - top)} fill={col} rx={2} />
          </g>
        );
      })}
    </svg>
  );
}

export function ImpulsePullbackLab() {
  const [compId, setCompId] = useState(IMPULSE_COMPARISONS[0].id);
  const comp = IMPULSE_COMPARISONS.find((c) => c.id === compId) ?? IMPULSE_COMPARISONS[0];
  const impStats = measureLeg(comp.impulse);
  const pbStats = measureLeg(comp.pullback);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="panel panel-pad">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div>
            <h3 className="panel-title">Impulsive Leg vs. Corrective Pullback</h3>
            <p className="panel-sub">Compare real speed, body %, and candle overlap side by side</p>
          </div>
          <div className="segmented">
            {IMPULSE_COMPARISONS.map((c) => (
              <button key={c.id} type="button" className={`seg-btn ${compId === c.id ? 'active' : ''}`} onClick={() => setCompId(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {/* Impulse */}
          <div style={{ border: '1px solid var(--bull-border)', background: 'var(--bg-subtle)', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 13 }}>{comp.impulseTitle}</strong>
              <span className="pill pill-live" style={{ fontSize: 10.5 }}>Conviction</span>
            </div>
            <div style={{ padding: '10px 10px 4px' }}>
              <MiniLegChart bars={comp.impulse} label={comp.impulseTitle} />
            </div>
            <div className="mono" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: '1px solid var(--border)', fontSize: 11.5, padding: '10px 12px', gap: 6 }}>
              <div><div style={{ color: 'var(--text-muted)' }}>Speed/bar</div><strong>{impStats.speed}</strong></div>
              <div><div style={{ color: 'var(--text-muted)' }}>Body %</div><strong style={{ color: 'var(--bull)' }}>{impStats.avgBodyPct}%</strong></div>
              <div><div style={{ color: 'var(--text-muted)' }}>Overlap</div><strong>{impStats.overlapPct}%</strong></div>
            </div>
          </div>

          {/* Pullback */}
          <div style={{ border: '1px solid var(--border)', background: 'var(--bg-subtle)', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 13 }}>{comp.pullbackTitle}</strong>
              <span className="pill pill-warn" style={{ fontSize: 10.5 }}>Corrective</span>
            </div>
            <div style={{ padding: '10px 10px 4px' }}>
              <MiniLegChart bars={comp.pullback} label={comp.pullbackTitle} />
            </div>
            <div className="mono" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: '1px solid var(--border)', fontSize: 11.5, padding: '10px 12px', gap: 6 }}>
              <div><div style={{ color: 'var(--text-muted)' }}>Speed/bar</div><strong>{pbStats.speed}</strong></div>
              <div><div style={{ color: 'var(--text-muted)' }}>Body %</div><strong>{pbStats.avgBodyPct}%</strong></div>
              <div><div style={{ color: 'var(--text-muted)' }}>Overlap</div><strong style={{ color: 'var(--accent)' }}>{pbStats.overlapPct}%</strong></div>
            </div>
          </div>
        </div>

        <div className="story-callout" style={{ marginTop: 16 }}>
          <div className="story-callout-title">Key Rule to Observe</div>
          <p>{comp.takeaway}</p>
        </div>
      </div>
    </div>
  );
}
