export function MarketPhases() {
  return (
    <div className="traps-grid">
      <article className="panel trap-card">
        <div className="trap-visual">
          <svg viewBox="0 0 240 120" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Trending market phase">
            <polyline points="20,98 62,62 90,78 136,36 162,54 214,18" fill="none" stroke="var(--bull)" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
            {[
              [20, 98], [62, 62], [90, 78], [136, 36], [162, 54], [214, 18],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={4} fill="var(--bull)" />
            ))}
            <text x={120} y={112} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Clean HH & HL progression</text>
          </svg>
        </div>
        <div className="trap-body">
          <span className="pill pill-live" style={{ alignSelf: 'flex-start' }}>Phase 1 · Trending</span>
          <h3>One-Sided Expansion</h3>
          <p>
            Fast impulses followed by shallow, slow pullbacks. <strong>Game plan:</strong> trade <em>with</em> the impulse after pullbacks — avoid fighting the dominant side.
          </p>
        </div>
      </article>

      <article className="panel trap-card">
        <div className="trap-visual">
          <svg viewBox="0 0 240 120" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Ranging market phase">
            <line x1={18} y1={28} x2={222} y2={28} stroke="var(--accent)" strokeWidth={1.3} strokeDasharray="4 3" />
            <line x1={18} y1={88} x2={222} y2={88} stroke="var(--accent)" strokeWidth={1.3} strokeDasharray="4 3" />
            <polyline points="22,82 54,32 88,84 124,30 158,82 192,32 216,66" fill="none" stroke="var(--text-secondary)" strokeWidth={2.4} strokeLinejoin="round" />
            <text x={120} y={112} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Liquidity stacks at top & bottom edges</text>
          </svg>
        </div>
        <div className="trap-body">
          <span className="pill pill-warn" style={{ alignSelf: 'flex-start' }}>Phase 2 · Ranging</span>
          <h3>Balanced Accumulation Box</h3>
          <p>
            Price bounces cleanly between two obvious walls building stops outside both edges. <strong>Game plan:</strong> stay out of the middle; watch for sweeps at the extremes.
          </p>
        </div>
      </article>

      <article className="panel trap-card">
        <div className="trap-visual">
          <svg viewBox="0 0 240 120" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Choppy market phase">
            <polyline points="20,60 44,24 62,92 84,38 106,82 128,44 150,94 176,22 198,74 218,52" fill="none" stroke="var(--bear)" strokeWidth={2.2} strokeLinejoin="round" />
            <text x={120} y={112} textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Erratic wicks, zero clean structure</text>
          </svg>
        </div>
        <div className="trap-body">
          <span className="pill pill-bear" style={{ alignSelf: 'flex-start' }}>Phase 3 · Choppy</span>
          <h3>Low-Quality Noise</h3>
          <p>
            Overlapping bars with oversized spikes in both directions (common during midday lulls or news). <strong>Game plan:</strong> sit on your hands — no setup is better than a bad one.
          </p>
        </div>
      </article>
    </div>
  );
}
