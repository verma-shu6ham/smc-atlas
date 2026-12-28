import { useMemo, useState } from 'react';
import { findSwings } from '../../detectors/swings';
import { SWING_LAB_CANDLES } from './data';

export function SwingRuleLab() {
  const [lookback, setLookback] = useState(2);
  const [labelStyle, setLabelStyle] = useState<'simple' | 'structure'>('simple');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const swings = useMemo(() => findSwings(SWING_LAB_CANDLES, lookback, labelStyle), [lookback, labelStyle]);
  const swingMap = useMemo(() => {
    const m = new Map<number, typeof swings>();
    for (const s of swings) {
      const list = m.get(s.index) ?? [];
      list.push(s);
      m.set(s.index, list);
    }
    return m;
  }, [swings]);

  // Keep selected index valid or default to first detected swing
  const activeSwing =
    swings.find((s) => s.index === selectedIdx) ??
    swings[Math.min(1, Math.max(0, swings.length - 1))] ??
    null;

  const minP = 98.5;
  const maxP = 118.2;
  const W = 680;
  const H = 290;
  const LEFT = 40;
  const RIGHT = W - 20;
  const STEP_X = (RIGHT - LEFT) / SWING_LAB_CANDLES.length;
  const y = (p: number) => 28 + ((maxP - p) / (maxP - minP)) * (H - 60);
  const cx = (i: number) => LEFT + STEP_X * (i + 0.5);

  const windowStart = activeSwing ? Math.max(0, activeSwing.index - lookback) : -1;
  const windowEnd = activeSwing ? Math.min(SWING_LAB_CANDLES.length - 1, activeSwing.index + lookback) : -1;

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <div className="panel-title">Objective Fractal Swing Rule</div>
          <div className="panel-sub">
            Slide the lookback ({lookback * 2 + 1}-candle rule) to see minor noise vs. major structure. Tap any bar to inspect its bracket.
          </div>
        </div>
        <div className="segmented">
          <button
            type="button"
            className={`seg-btn ${labelStyle === 'simple' ? 'active' : ''}`}
            onClick={() => setLabelStyle('simple')}
          >
            SH / SL
          </button>
          <button
            type="button"
            className={`seg-btn ${labelStyle === 'structure' ? 'active' : ''}`}
            onClick={() => setLabelStyle('structure')}
          >
            HH / HL Preview
          </button>
        </div>
      </div>

      {/* Lookback Slider Strip */}
      <div style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
        <div className="slider-item" style={{ flex: '1 1 260px', maxWidth: 420 }}>
          <label htmlFor="swing-lookback-slider" style={{ marginBottom: 4, gap: 8 }}>
            <span>Fractal Lookback (each side)</span>
            <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700, whiteSpace: 'nowrap' }}>
              {lookback}L + 1 + {lookback}R ({lookback * 2 + 1}-bar)
            </span>
          </label>
          <input
            id="swing-lookback-slider"
            type="range"
            min={1}
            max={4}
            step={1}
            value={lookback}
            onChange={(e) => setLookback(Number(e.target.value))}
          />
        </div>
        <span className="pill mono">{swings.length} swings detected</span>
      </div>

      {/* SVG Chart */}
      <div style={{ padding: '12px 14px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: 520, height: 'auto', display: 'block', maxHeight: 310 }} role="img" aria-label="Interactive fractal swing chart">
          {/* Grid */}
          {[100, 105, 110, 115].map((p) => (
            <g key={p}>
              <line x1={LEFT} x2={RIGHT} y1={y(p)} y2={y(p)} stroke="var(--border)" strokeDasharray="3 4" />
              <text x={LEFT - 8} y={y(p) + 4} textAnchor="end" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)">
                {p}
              </text>
            </g>
          ))}

          {/* Shaded bracket around selected swing */}
          {activeSwing && (
            <rect
              x={cx(windowStart) - STEP_X * 0.45}
              y={18}
              width={(windowEnd - windowStart + 1) * STEP_X - STEP_X * 0.1}
              height={H - 42}
              fill="var(--accent-soft)"
              stroke="var(--accent-border)"
              strokeDasharray="4 3"
              rx={6}
            />
          )}

          {/* Candles */}
          {SWING_LAB_CANDLES.map((c, idx) => {
            const x = cx(idx);
            const bull = c.close >= c.open;
            const col = bull ? 'var(--bull)' : 'var(--bear)';
            const top = y(Math.max(c.open, c.close));
            const bot = y(Math.min(c.open, c.close));
            const hits = swingMap.get(idx) ?? [];
            const isCenter = activeSwing?.index === idx;

            return (
              <g
                key={c.time}
                style={{ cursor: hits.length ? 'pointer' : 'default' }}
                onClick={() => hits.length && setSelectedIdx(idx)}
              >
                <line x1={x} y1={y(c.high)} x2={x} y2={y(c.low)} stroke={col} strokeWidth={isCenter ? 2.8 : 2} />
                <rect x={x - STEP_X * 0.28} y={top} width={STEP_X * 0.56} height={Math.max(3, bot - top)} fill={col} rx={2} />
                {hits.map((h) => {
                  const tagColor =
                    labelStyle === 'structure'
                      ? h.label === 'HH' || h.label === 'HL'
                        ? 'var(--bull)'
                        : h.label === 'LH' || h.label === 'LL'
                        ? 'var(--bear)'
                        : 'var(--accent)'
                      : h.kind === 'high'
                      ? 'var(--bear)'
                      : 'var(--bull)';
                  return (
                    <g key={`${h.kind}-${h.index}`}>
                      <circle
                        cx={x}
                        cy={h.kind === 'high' ? y(c.high) - 9 : y(c.low) + 9}
                        r={isCenter ? 4.5 : 3.5}
                        fill={tagColor}
                      />
                      <text
                        x={x}
                        y={h.kind === 'high' ? y(c.high) - 18 : y(c.low) + 23}
                        textAnchor="middle"
                        fill={tagColor}
                        fontSize="10.5"
                        fontFamily="var(--font-mono)"
                        fontWeight="700"
                      >
                        {h.label}
                      </text>
                    </g>
                  );
                })}
                <text x={x} y={H - 8} textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                  {idx + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Swing Inspection Footer */}
      <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>
        {activeSwing ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <div>
              <strong style={{ fontSize: 13.5 }}>
                Selected: Candle #{activeSwing.index + 1} ({activeSwing.label} @ {activeSwing.price.toFixed(1)})
              </strong>
              <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                Confirmed because its {activeSwing.kind === 'high' ? 'High' : 'Low'} beats the {lookback} bar(s) on the left (bars #{windowStart + 1}–#{activeSwing.index}) AND the {lookback} bar(s) on the right (bars #{activeSwing.index + 2}–#{windowEnd + 1}).
              </p>
            </div>
            <span className="pill pill-warn mono">Lag: {lookback} bars</span>
          </div>
        ) : (
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No swings found at this lookback setting.</p>
        )}
      </div>
    </div>
  );
}
