import { useState } from 'react';
import { Eye, EyeOff, Play, RotateCcw } from 'lucide-react';
import { mergeCandles } from '../../lib/candleMath';
import { COMPRESSION_SCENARIOS } from './data';

export function TimeframeCompressionLab() {
  const [scenarioId, setScenarioId] = useState(COMPRESSION_SCENARIOS[0].id);
  const [visibleCount, setVisibleCount] = useState(4);
  const [showConnectors, setShowConnectors] = useState(true);

  const scenario = COMPRESSION_SCENARIOS.find((s) => s.id === scenarioId) ?? COMPRESSION_SCENARIOS[0];
  const shownBars = scenario.bars.slice(0, visibleCount);
  const merged = mergeCandles(shownBars);

  const allP = scenario.bars.flatMap((b) => [b.high, b.low]);
  const minP = Math.floor(Math.min(...allP) - 2);
  const maxP = Math.ceil(Math.max(...allP) + 2);

  const W = 640;
  const H = 290;
  const PAD_T = 26;
  const PAD_B = 34;
  const y = (p: number) => PAD_T + ((maxP - p) / (maxP - minP)) * (H - PAD_T - PAD_B);

  const barCenters = [105, 175, 245, 315];
  const mergedX = 505;
  const bodyW = 34;
  const mBodyW = 72;

  const isBull = (c: { open: number; close: number }) => c.close >= c.open;
  const tone = (c: { open: number; close: number }) => (isBull(c) ? 'var(--bull)' : 'var(--bear)');

  const handleScenario = (id: string) => {
    setScenarioId(id);
    setVisibleCount(4);
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <div className="panel-title">1H Candle = Four 15m Candles</div>
          <div className="panel-sub">Step through each 15-minute bar and watch the single 1-hour bar form mathematically</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setShowConnectors((v) => !v)}
          >
            {showConnectors ? <Eye size={14} /> : <EyeOff size={14} />}
            X-Ray Links
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setVisibleCount((n) => (n < 4 ? n + 1 : 1))}
          >
            <Play size={13} />
            {visibleCount < 4 ? `Show 15m #${visibleCount + 1}` : 'Replay 1 → 4'}
          </button>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() => setVisibleCount(4)}
            title="Show all 4 bars"
            aria-label="Show all 4 bars"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)' }}>
        <div className="preset-row">
          {COMPRESSION_SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`preset-chip ${scenarioId === s.id ? 'active' : ''}`}
              onClick={() => handleScenario(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '12px 16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ width: '100%', minWidth: 500, height: 'auto', display: 'block', maxHeight: 310 }}
          role="img"
          aria-label="Side by side view of four 15 minute candles compressed into one 1 hour candle"
        >
          {/* Price Grid */}
          {[minP + 2, Math.round((minP + maxP) / 2), maxP - 2].map((price) => (
            <g key={price}>
              <line
                x1={42}
                x2={W - 22}
                y1={y(price)}
                y2={y(price)}
                stroke="var(--border)"
                strokeDasharray="3 4"
              />
              <text
                x={34}
                y={y(price) + 4}
                textAnchor="end"
                fill="var(--text-muted)"
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                {price}
              </text>
            </g>
          ))}

          {/* Section divider */}
          <line x1={396} y1={16} x2={396} y2={H - 18} stroke="var(--border-strong)" strokeDasharray="4 4" />
          <text x={210} y={16} textAnchor="middle" fill="var(--text-secondary)" fontSize="11.5" fontWeight="600">
            Four 15-Minute Candles (LTF Detail)
          </text>
          <text x={mergedX} y={16} textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="600">
            Merged 1-Hour Candle (HTF View)
          </text>

          {/* X-Ray Connectors: Open, High, Low, Close */}
          {showConnectors && (
            <g>
              <line
                x1={barCenters[0] - bodyW / 2}
                y1={y(merged.open)}
                x2={mergedX - mBodyW / 2}
                y2={y(merged.open)}
                stroke="var(--accent)"
                strokeWidth={1.3}
                strokeDasharray="4 3"
                opacity={0.85}
              />
              <line
                x1={barCenters[0]}
                y1={y(merged.high)}
                x2={mergedX}
                y2={y(merged.high)}
                stroke="var(--text-muted)"
                strokeWidth={1.2}
                strokeDasharray="2 3"
              />
              <line
                x1={barCenters[0]}
                y1={y(merged.low)}
                x2={mergedX}
                y2={y(merged.low)}
                stroke="var(--text-muted)"
                strokeWidth={1.2}
                strokeDasharray="2 3"
              />
              <line
                x1={barCenters[shownBars.length - 1] + bodyW / 2}
                y1={y(merged.close)}
                x2={mergedX - mBodyW / 2}
                y2={y(merged.close)}
                stroke={tone(merged)}
                strokeWidth={1.3}
                strokeDasharray="4 3"
                opacity={0.9}
              />
            </g>
          )}

          {/* 15m Bars */}
          {scenario.bars.map((b, idx) => {
            const visible = idx < visibleCount;
            const cx = barCenters[idx];
            const top = y(Math.max(b.open, b.close));
            const bot = y(Math.min(b.open, b.close));
            return (
              <g key={b.time} opacity={visible ? 1 : 0.14}>
                <line x1={cx} y1={y(b.high)} x2={cx} y2={y(b.low)} stroke={tone(b)} strokeWidth={2.5} strokeLinecap="round" />
                <rect x={cx - bodyW / 2} y={top} width={bodyW} height={Math.max(4, bot - top)} fill={tone(b)} rx={4} />
                <text
                  x={cx}
                  y={H - 12}
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                >
                  :{idx * 15 === 0 ? '00' : idx * 15}
                </text>
              </g>
            );
          })}

          {/* Merged 1H Bar */}
          <g>
            <line
              x1={mergedX}
              y1={y(merged.high)}
              x2={mergedX}
              y2={y(merged.low)}
              stroke={tone(merged)}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <rect
              x={mergedX - mBodyW / 2}
              y={y(Math.max(merged.open, merged.close))}
              width={mBodyW}
              height={Math.max(4, y(Math.min(merged.open, merged.close)) - y(Math.max(merged.open, merged.close)))}
              fill={tone(merged)}
              rx={5}
            />
            {showConnectors && (
              <g fontFamily="var(--font-mono)" fontSize="11">
                <text x={mergedX + mBodyW / 2 + 10} y={y(merged.high) + 4} fill="var(--text-secondary)">
                  H {merged.high.toFixed(1)}
                </text>
                <text x={mergedX + mBodyW / 2 + 10} y={y(merged.low) + 4} fill="var(--text-secondary)">
                  L {merged.low.toFixed(1)}
                </text>
                <text x={mergedX + mBodyW / 2 + 10} y={y(merged.open) + 4} fill="var(--accent)">
                  O {merged.open.toFixed(1)}
                </text>
                <text x={mergedX + mBodyW / 2 + 10} y={y(merged.close) + 18} fill={tone(merged)}>
                  C {merged.close.toFixed(1)}
                </text>
              </g>
            )}
            <text
              x={mergedX}
              y={H - 12}
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="11"
              fontFamily="var(--font-mono)"
            >
              1H ({shownBars.length * 15}m)
            </text>
          </g>
        </svg>
      </div>

      <div style={{ padding: '16px 18px', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 14 }}>
        <div style={{ maxWidth: 680 }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{scenario.headline}</div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{scenario.takeaway}</p>
        </div>
        <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span>O {merged.open.toFixed(1)}</span>
          <span>H {merged.high.toFixed(1)}</span>
          <span>L {merged.low.toFixed(1)}</span>
          <span style={{ color: tone(merged), fontWeight: 600 }}>C {merged.close.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}
