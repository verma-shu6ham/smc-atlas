export function MythsAndRules() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="traps-grid">
        <article className="panel panel-pad">
          <span className="pill pill-bear" style={{ marginBottom: 10 }}>Myth #1</span>
          <h3 style={{ fontSize: 14.5, marginBottom: 6 }}>“Banks hunt my personal stop-loss.”</h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            No desk cares about a single retail order. They care about <strong>huge clusters</strong> of stops sitting behind obvious highs and lows because those clusters supply enough opposing volume to fill giant institutional orders.
          </p>
        </article>

        <article className="panel panel-pad">
          <span className="pill pill-bear" style={{ marginBottom: 10 }}>Myth #2</span>
          <h3 style={{ fontSize: 14.5, marginBottom: 6 }}>“SMC shows secret bank order books.”</h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            A candlestick only records <strong>past matched trades</strong>. SMC is a structured lens for estimating where resting orders probably sit — it still requires confirmation and strict risk control.
          </p>
        </article>

        <article className="panel panel-pad">
          <span className="pill pill-live" style={{ marginBottom: 10 }}>Key Truth</span>
          <h3 style={{ fontSize: 14.5, marginBottom: 6 }}>Every Trade Matches Equal Quantity</h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            Price never moves because “more shares were bought than sold.” It moves when <strong>urgent takers</strong> lift resting quotes faster than they refill — or when market makers <strong>cancel/replace</strong> quotes.
          </p>
        </article>
      </div>

      {/* Order Comparison Reference Table */}
      <div className="panel" style={{ overflowX: 'auto' }}>
        <div className="panel-header">
          <div className="panel-title">Quick Reference: Core Order Types</div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 500 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left', color: 'var(--text-muted)', fontSize: 11.5 }}>
              <th style={{ padding: '10px 16px' }}>ORDER TYPE</th>
              <th style={{ padding: '10px 16px' }}>HOW IT EXECUTES</th>
              <th style={{ padding: '10px 16px' }}>LIQUIDITY ROLE</th>
              <th style={{ padding: '10px 16px' }}>SLIPPAGE / FILL RISK</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '12px 16px', fontWeight: 600 }}>Market Order</td>
              <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>Fills immediately at best available quotes</td>
              <td style={{ padding: '12px 16px' }}><span className="pill pill-warn">Consumes (Taker)</span></td>
              <td style={{ padding: '12px 16px', color: 'var(--bear)' }}>Higher in thin books</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '12px 16px', fontWeight: 600 }}>Limit Order</td>
              <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>Passive: waits at your price (marketable limit crosses immediately)</td>
              <td style={{ padding: '12px 16px' }}><span className="pill pill-live">Maker (if resting)</span></td>
              <td style={{ padding: '12px 16px', color: 'var(--bull)' }}>Price capped (may miss)</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '12px 16px', fontWeight: 600 }}>Stop-Market (SL-M)</td>
              <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>Triggers into a Market order (discontinued on NSE options)</td>
              <td style={{ padding: '12px 16px' }}><span className="pill pill-bear">Fuels Cascades</span></td>
              <td style={{ padding: '12px 16px', color: 'var(--bear)' }}>High during fast spikes</td>
            </tr>
            <tr>
              <td style={{ padding: '12px 16px', fontWeight: 600 }}>Stop-Limit (SL)</td>
              <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>Triggers into a capped Limit order (required for NSE options)</td>
              <td style={{ padding: '12px 16px' }}><span className="pill pill-warn">Conditional</span></td>
              <td style={{ padding: '12px 16px', color: 'var(--accent)' }}>Can stay unfilled on gaps</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
