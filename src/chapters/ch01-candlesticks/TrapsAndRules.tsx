export function TrapsAndRules() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="traps-grid">
        {/* Trap 1 */}
        <article className="panel trap-card">
          <div className="trap-visual">
            <svg viewBox="0 0 240 120" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Pin bar failing in sideways chop">
              <line x1={20} y1={35} x2={220} y2={35} stroke="var(--border-strong)" strokeDasharray="3 3" />
              <line x1={20} y1={90} x2={220} y2={90} stroke="var(--border-strong)" strokeDasharray="3 3" />
              {[
                [42, 62, 50, 74, 58, 'var(--bear)'],
                [76, 58, 52, 82, 64, 'var(--bull)'],
                [110, 66, 58, 92, 68, 'var(--bull)'],
                [144, 68, 54, 72, 56, 'var(--bear)'],
                [178, 56, 50, 86, 82, 'var(--bear)'],
              ].map(([cx, o, h, l, c, col]) => (
                <g key={String(cx)}>
                  <line x1={cx} y1={h} x2={cx} y2={l} stroke={String(col)} strokeWidth={2} />
                  <rect
                    x={Number(cx) - 8}
                    y={Math.min(Number(o), Number(c))}
                    width={16}
                    height={Math.max(3, Math.abs(Number(o) - Number(c)))}
                    fill={String(col)}
                    rx={2}
                  />
                </g>
              ))}
              <circle cx={110} cy={92} r={5} fill="none" stroke="var(--accent)" strokeWidth={1.6} />
              <text x={110} y={110} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">
                Random chop wick fails
              </text>
            </svg>
          </div>
          <div className="trap-body">
            <span className="pill pill-warn" style={{ alignSelf: 'flex-start' }}>Trap #1</span>
            <h3>Wick ≠ Automatic Reversal</h3>
            <p>
              A long lower wick floating inside random sideways chop rarely holds. Smart Money traders wait for rejection wicks <strong>at key highs/lows</strong> followed by conviction.
            </p>
          </div>
        </article>

        {/* Trap 2 */}
        <article className="panel trap-card">
          <div className="trap-visual">
            <svg viewBox="0 0 240 120" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Green candle with huge upper wick">
              <line x1={120} y1={14} x2={120} y2={106} stroke="var(--border)" strokeDasharray="3 4" />
              {/* Green but weak */}
              <line x1={62} y1={18} x2={62} y2={92} stroke="var(--bull)" strokeWidth={2.5} />
              <rect x={46} y={76} width={32} height={11} fill="var(--bull)" rx={2} />
              <text x={62} y={110} textAnchor="middle" fill="var(--bear)" fontSize="9.5" fontWeight="600">
                Green, rejected
              </text>
              {/* Red but strong close */}
              <line x1={178} y1={18} x2={178} y2={94} stroke="var(--bear)" strokeWidth={2.5} />
              <rect x={162} y={24} width={32} height={64} fill="var(--bear)" rx={2} />
              <text x={178} y={110} textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontWeight="600">
                Red, strong close
              </text>
            </svg>
          </div>
          <div className="trap-body">
            <span className="pill pill-warn" style={{ alignSelf: 'flex-start' }}>Trap #2</span>
            <h3>Color Can Lie — Close Location Doesn’t</h3>
            <p>
              Closing 1 tick above the Open paints a candle green even when sellers rejected ~78% of the rally. Always ask: <strong>where inside the range did price finish?</strong>
            </p>
          </div>
        </article>

        {/* Trap 3 */}
        <article className="panel trap-card">
          <div className="trap-visual">
            <svg viewBox="0 0 240 120" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="1H candle hiding lower timeframe sweep">
              <text x={60} y={22} textAnchor="middle" fill="var(--text-muted)" fontSize="10">1H View</text>
              <line x1={60} y1={32} x2={60} y2={94} stroke="var(--text-secondary)" strokeWidth={2.5} />
              <rect x={44} y={58} width={32} height={8} fill="var(--text-secondary)" rx={2} />
              <text x={120} y={66} textAnchor="middle" fill="var(--accent)" fontSize="14" fontWeight="700">→</text>
              <text x={180} y={22} textAnchor="middle" fill="var(--text-muted)" fontSize="10">15m Inside</text>
              {/* Strictly obeys 1H OHLC: O=58 (bar 1), H=32 (bar 2), L=94 (bar 3), C=66 (bar 4) */}
              <line x1={154} y1={42} x2={154} y2={64} stroke="var(--bull)" strokeWidth={2} />
              <rect x={148} y={46} width={12} height={12} fill="var(--bull)" rx={2} />
              <line x1={172} y1={32} x2={172} y2={50} stroke="var(--bull)" strokeWidth={2} />
              <rect x={166} y={38} width={12} height={8} fill="var(--bull)" rx={2} />
              <line x1={190} y1={36} x2={190} y2={94} stroke="var(--bear)" strokeWidth={2} />
              <rect x={184} y={38} width={12} height={38} fill="var(--bear)" rx={2} />
              <line x1={208} y1={60} x2={208} y2={82} stroke="var(--bull)" strokeWidth={2} />
              <rect x={202} y={66} width={12} height={10} fill="var(--bull)" rx={2} />
              <text x={120} y={110} textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">
                Same doji hides a sweep inside
              </text>
            </svg>
          </div>
          <div className="trap-body">
            <span className="pill pill-warn" style={{ alignSelf: 'flex-start' }}>Trap #3</span>
            <h3>Forgetting to Look Inside HTF Bars</h3>
            <p>
              Don’t memorize 50 candle names. Whenever a higher-timeframe candle looks indecisive or shows a big wick, drop one timeframe down to read the real sequence.
            </p>
          </div>
        </article>
      </div>

      {/* Exact Objective Checklist */}
      <div className="panel panel-pad">
        <h3 className="panel-title" style={{ marginBottom: 12 }}>Your 3-Second Candle Reading Rule (Use on Any Chart)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--accent)', marginBottom: 4 }}>01 · CLOSE LOCATION</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Top 25% of range = buyers finished in control. Bottom 25% = sellers finished in control. Middle = pause or battle.
            </p>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--accent)', marginBottom: 4 }}>02 · BODY VS. WICK RATIO</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Body ≥ 70% means decisive expansion. A single wick ≥ 60% signals strong rejection at that price extreme.
            </p>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--accent)', marginBottom: 4 }}>03 · CONTEXT BEFORE ACTION</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Never trade a candle shape alone. Open the Chart Sandbox and test our <strong>Ch. 1 Rejection Wicks</strong> overlay across BTC, Gold, & NIFTY 50.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
