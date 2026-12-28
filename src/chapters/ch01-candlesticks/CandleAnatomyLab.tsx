import { useState } from 'react';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { analyzeCandle, clampCandle } from '../../lib/candleMath';
import { CANDLE_PRESETS } from './data';

const INITIAL = CANDLE_PRESETS[2].ohlc; // Lower Rejection pin bar

export function CandleAnatomyLab() {
  const [ohlc, setOhlc] = useState(INITIAL);
  const [activePreset, setActivePreset] = useState('bull-rej');
  const [showLabels, setShowLabels] = useState(true);

  const anatomy = analyzeCandle({ time: 0, ...ohlc });
  const minP = 96;
  const maxP = 126;

  // SVG plot geometry
  const W = 440;
  const H = 330;
  const PAD_T = 28;
  const PAD_B = 26;
  const plotH = H - PAD_T - PAD_B;
  const y = (p: number) => PAD_T + ((maxP - p) / (maxP - minP)) * plotH;

  const cx = 195;
  const bodyW = 68;
  const bodyTop = y(Math.max(ohlc.open, ohlc.close));
  const bodyBot = y(Math.min(ohlc.open, ohlc.close));
  const bodyH = Math.max(4, bodyBot - bodyTop);
  const color = anatomy.bullish ? 'var(--bull)' : 'var(--bear)';

  const handleChange = (field: 'open' | 'high' | 'low' | 'close', val: number) => {
    setActivePreset('');
    const next = clampCandle({ ...ohlc, [field]: val }, field);
    setOhlc({ open: next.open, high: next.high, low: next.low, close: next.close });
  };

  const applyPreset = (id: string) => {
    const found = CANDLE_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setActivePreset(id);
    setOhlc(found.ohlc);
  };

  const callouts = [
    { label: 'High', price: ohlc.high, yPos: y(ohlc.high), color: 'var(--text)' },
    { label: anatomy.bullish ? 'Close' : 'Open', price: Math.max(ohlc.open, ohlc.close), yPos: bodyTop, color: color },
    { label: anatomy.bullish ? 'Open' : 'Close', price: Math.min(ohlc.open, ohlc.close), yPos: bodyBot, color: 'var(--text-secondary)' },
    { label: 'Low', price: ohlc.low, yPos: y(ohlc.low), color: 'var(--text)' },
  ];

  // Spread close callout labels vertically so they never collide
  const spacedY = callouts.map((c) => c.yPos);
  for (let i = 1; i < spacedY.length; i++) {
    if (spacedY[i] - spacedY[i - 1] < 22) {
      spacedY[i] = spacedY[i - 1] + 22;
    }
  }
  if (spacedY[3] > H - 14) {
    const shift = spacedY[3] - (H - 14);
    for (let i = 0; i < spacedY.length; i++) spacedY[i] -= shift;
  }

  const wickHighlightUpper = anatomy.upperWickPct >= 45;
  const wickHighlightLower = anatomy.lowerWickPct >= 45;

  return (
    <div className="lab-grid">
      {/* Left: Big interactive candlestick SVG */}
      <div className="panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">Live Candlestick Anatomy</div>
            <div className="panel-sub">Drag sliders or tap a preset to watch the candle story change</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              id="toggle-anatomy-labels"
              type="button"
              className="btn btn-sm"
              onClick={() => setShowLabels((v) => !v)}
            >
              {showLabels ? <Eye size={14} /> : <EyeOff size={14} />}
              {showLabels ? 'Labels ON' : 'Raw View'}
            </button>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => applyPreset('bull-rej')}
              title="Reset candle"
              aria-label="Reset candle"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        <div style={{ padding: '12px 16px 14px', borderBottom: '1px solid var(--border)' }}>
          <div className="preset-row">
            {CANDLE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`preset-chip ${activePreset === p.id ? 'active' : ''}`}
                onClick={() => applyPreset(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '10px 12px 14px', background: 'var(--bg-subtle)', borderRadius: '0 0 12px 12px' }}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 350 }}
            role="img"
            aria-label={`Interactive candlestick showing ${anatomy.archetype}`}
          >
            {/* Reference grid lines */}
            {[100, 105, 110, 115, 120, 125].map((price) => (
              <g key={price}>
                <line
                  x1={38}
                  x2={W - 18}
                  y1={y(price)}
                  y2={y(price)}
                  stroke="var(--border)"
                  strokeWidth={1}
                  strokeDasharray="3 4"
                />
                <text
                  x={30}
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

            {/* Highlighted rejection zones behind candle */}
            {showLabels && wickHighlightUpper && (
              <rect
                x={cx - 56}
                y={y(ohlc.high)}
                width={112}
                height={Math.max(4, bodyTop - y(ohlc.high))}
                fill="var(--bear-soft)"
                stroke="var(--bear-border)"
                strokeDasharray="4 3"
                rx={6}
              />
            )}
            {showLabels && wickHighlightLower && (
              <rect
                x={cx - 56}
                y={bodyBot}
                width={112}
                height={Math.max(4, y(ohlc.low) - bodyBot)}
                fill="var(--bull-soft)"
                stroke="var(--bull-border)"
                strokeDasharray="4 3"
                rx={6}
              />
            )}

            {/* Upper & Lower wicks */}
            <line x1={cx} y1={y(ohlc.high)} x2={cx} y2={y(ohlc.low)} stroke={color} strokeWidth={4} strokeLinecap="round" />

            {/* Real body */}
            <rect
              x={cx - bodyW / 2}
              y={bodyTop}
              width={bodyW}
              height={bodyH}
              fill={color}
              rx={5}
            />

            {/* Callout leader lines & OHLC labels */}
            {showLabels &&
              callouts.map((c, idx) => (
                <g key={c.label}>
                  <line
                    x1={idx === 0 || idx === 3 ? cx + 8 : cx + bodyW / 2 + 4}
                    y1={c.yPos}
                    x2={278}
                    y2={spacedY[idx]}
                    stroke="var(--border-strong)"
                    strokeWidth={1.1}
                    strokeDasharray="2 2"
                  />
                  <circle
                    cx={idx === 0 || idx === 3 ? cx + 6 : cx + bodyW / 2 + 3}
                    cy={c.yPos}
                    r={3}
                    fill={c.color}
                  />
                  <text
                    x={286}
                    y={spacedY[idx] + 4}
                    fill="var(--text-secondary)"
                    fontSize="12"
                    fontWeight="600"
                  >
                    {c.label}
                  </text>
                  <text
                    x={344}
                    y={spacedY[idx] + 4}
                    fill={c.color}
                    fontSize="12"
                    fontFamily="var(--font-mono)"
                    fontWeight="600"
                  >
                    {c.price.toFixed(1)}
                  </text>
                </g>
              ))}

            {/* Left-side wick/body bracket annotations */}
            {showLabels && anatomy.upperWickPct >= 14 && (
              <text
                x={cx - 64}
                y={(y(ohlc.high) + bodyTop) / 2 + 4}
                textAnchor="end"
                fill="var(--bear)"
                fontSize="11"
                fontWeight="600"
              >
                Upper {anatomy.upperWickPct}%
              </text>
            )}
            {showLabels && anatomy.bodyPct >= 16 && (
              <text
                x={cx - 46}
                y={(bodyTop + bodyBot) / 2 + 4}
                textAnchor="end"
                fill="var(--text-secondary)"
                fontSize="11"
                fontWeight="600"
              >
                Body {anatomy.bodyPct}%
              </text>
            )}
            {showLabels && anatomy.lowerWickPct >= 14 && (
              <text
                x={cx - 64}
                y={(bodyBot + y(ohlc.low)) / 2 + 4}
                textAnchor="end"
                fill="var(--bull)"
                fontSize="11"
                fontWeight="600"
              >
                Lower {anatomy.lowerWickPct}%
              </text>
            )}
          </svg>
        </div>
      </div>

      {/* Right: Sliders + Pressure Breakdown + Live Auction Story */}
      <div className="panel panel-pad">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 className="panel-title">Shape the Candle</h3>
          <span
            className={`pill ${
              anatomy.tone === 'bull' ? 'pill-live' : anatomy.tone === 'bear' ? 'pill-bear' : 'pill-warn'
            }`}
          >
            <span className="dot" />
            {anatomy.bullish ? 'Bullish Close' : 'Bearish Close'}
          </span>
        </div>

        <div className="slider-list">
          {(['high', 'open', 'close', 'low'] as const).map((field) => (
            <div key={field} className="slider-item">
              <label htmlFor={`slider-${field}`}>
                <span style={{ textTransform: 'capitalize', fontWeight: 500 }}>{field}</span>
                <span className="mono" style={{ color: 'var(--text)', fontWeight: 600 }}>
                  {ohlc[field].toFixed(1)}
                </span>
              </label>
              <input
                id={`slider-${field}`}
                type="range"
                min={97}
                max={125}
                step={0.5}
                value={ohlc[field]}
                onChange={(e) => handleChange(field, parseFloat(e.target.value))}
              />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Range Composition</span>
            <span className="mono" style={{ color: 'var(--text-muted)' }}>
              Span: {anatomy.range.toFixed(1)}
            </span>
          </div>

          <div className="anatomy-meter" aria-label="Candle proportion breakdown">
            <div style={{ width: `${anatomy.upperWickPct}%`, background: 'var(--bear)' }} />
            <div style={{ width: `${anatomy.bodyPct}%`, background: 'var(--accent)' }} />
            <div style={{ width: `${anatomy.lowerWickPct}%`, background: 'var(--bull)' }} />
          </div>

          <div className="meter-legend mono">
            <span style={{ color: 'var(--bear)' }}>Upper {anatomy.upperWickPct}%</span>
            <span style={{ color: 'var(--accent)' }}>Body {anatomy.bodyPct}%</span>
            <span style={{ color: 'var(--bull)' }}>Lower {anatomy.lowerWickPct}%</span>
          </div>
        </div>

        <div className="story-callout">
          <div className="story-callout-title">{anatomy.archetype}</div>
          <p>{anatomy.story}</p>
          <p className="mono" style={{ marginTop: 8, fontSize: 11.5, color: 'var(--text-muted)' }}>
            Close location in range: {anatomy.closePosPct}% (0% = at Low, 100% = at High)
          </p>
        </div>
      </div>
    </div>
  );
}
