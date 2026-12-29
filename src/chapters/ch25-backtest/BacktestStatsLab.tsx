import { useMemo, useState } from 'react';
import { ArrowRight, BarChart3, FlaskConical } from 'lucide-react';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { PaperTrade } from '../../types/curriculum';

// Clearly badged synthetic sample ONLY shown when the learner clicks "Preview Demo Sample"
const DEMO_SAMPLE_TRADES: PaperTrade[] = (() => {
  const rows: [string, string, string, string, 'win' | 'loss' | 'pass', number][] = [
    ['BTC / USD', 'Sweep + Rejection', 'Clean Trend', 'London KZ', 'win', 2.42],
    ['BTC / USD', 'BOS Continuation', 'Clean Trend', 'NY KZ', 'win', 1.88],
    ['BTC / USD', 'CHoCH Reversal', 'Choppy Range', 'Asia', 'loss', -1.12],
    ['ETH / USD', 'Sweep + Rejection', 'Clean Trend', 'NY KZ', 'win', 2.74],
    ['BTC / USD', 'Chop / Unclear', 'Choppy Range', 'Asia', 'pass', 0],
    ['SOL / USD', 'BOS Continuation', 'High-Vol Whip', 'NY KZ', 'loss', -1.16],
    ['ETH / USD', 'BOS Continuation', 'Clean Trend', 'London KZ', 'win', 1.91],
    ['BTC / USD', 'Sweep + Rejection', 'Balanced Swing', 'London KZ', 'loss', -1.09],
    ['BTC / USD', 'BOS Continuation', 'Choppy Range', 'Asia', 'loss', -1.13],
    ['ETH / USD', 'Sweep + Rejection', 'Clean Trend', 'NY KZ', 'win', 2.81],
    ['SOL / USD', 'CHoCH Reversal', 'Choppy Range', 'Off-Killzone', 'pass', 0],
    ['BTC / USD', 'Sweep + Rejection', 'Clean Trend', 'London KZ', 'loss', -1.11],
    ['BTC / USD', 'BOS Continuation', 'Clean Trend', 'NY KZ', 'win', 1.93],
    ['ETH / USD', 'CHoCH Reversal', 'High-Vol Whip', 'NY KZ', 'loss', -1.18],
    ['BTC / USD', 'Sweep + Rejection', 'Clean Trend', 'London KZ', 'win', 2.68],
    ['SOL / USD', 'Sweep + Rejection', 'Balanced Swing', 'NY KZ', 'win', 1.86],
    ['BTC / USD', 'Chop / Unclear', 'Choppy Range', 'Asia', 'pass', 0],
    ['ETH / USD', 'BOS Continuation', 'Choppy Range', 'Asia', 'loss', -1.11],
    ['BTC / USD', 'CHoCH Reversal', 'Balanced Swing', 'London KZ', 'loss', -1.08],
    ['SOL / USD', 'BOS Continuation', 'Clean Trend', 'NY KZ', 'win', 2.34],
    ['BTC / USD', 'Sweep + Rejection', 'High-Vol Whip', 'NY KZ', 'loss', -1.15],
    ['ETH / USD', 'Sweep + Rejection', 'Clean Trend', 'London KZ', 'win', 2.52],
    ['BTC / USD', 'BOS Continuation', 'Balanced Swing', 'London KZ', 'win', 1.79],
    ['BTC / USD', 'Chop / Unclear', 'Choppy Range', 'Off-Killzone', 'pass', 0],
    ['SOL / USD', 'CHoCH Reversal', 'Choppy Range', 'Asia', 'loss', -1.12],
    ['ETH / USD', 'BOS Continuation', 'Clean Trend', 'NY KZ', 'loss', -1.10],
    ['BTC / USD', 'Sweep + Rejection', 'Clean Trend', 'NY KZ', 'win', 2.91],
    ['BTC / USD', 'BOS Continuation', 'Clean Trend', 'London KZ', 'win', 1.90],
    ['ETH / USD', 'Sweep + Rejection', 'Balanced Swing', 'London KZ', 'loss', -1.09],
    ['SOL / USD', 'Sweep + Rejection', 'Clean Trend', 'NY KZ', 'win', 2.15],
    ['BTC / USD', 'CHoCH Reversal', 'Choppy Range', 'Asia', 'pass', 0],
    ['BTC / USD', 'BOS Continuation', 'High-Vol Whip', 'NY KZ', 'loss', -1.17],
    ['ETH / USD', 'Sweep + Rejection', 'Clean Trend', 'London KZ', 'win', 2.44],
    ['BTC / USD', 'Sweep + Rejection', 'Balanced Swing', 'NY KZ', 'win', 1.85],
    ['SOL / USD', 'BOS Continuation', 'Choppy Range', 'Asia', 'loss', -1.13],
    ['BTC / USD', 'Sweep + Rejection', 'Clean Trend', 'London KZ', 'loss', -1.08],
    ['ETH / USD', 'BOS Continuation', 'Clean Trend', 'NY KZ', 'win', 1.94],
    ['BTC / USD', 'CHoCH Reversal', 'Balanced Swing', 'Off-Killzone', 'pass', 0],
    ['SOL / USD', 'Sweep + Rejection', 'High-Vol Whip', 'NY KZ', 'loss', -1.15],
    ['BTC / USD', 'Sweep + Rejection', 'Clean Trend', 'NY KZ', 'win', 2.62],
  ];
  return rows.map(([symbol, setupTag, regime, session, outcome, rMultiple], idx) => ({
    id: `demo-${idx}`,
    symbol,
    timeframe: '15m',
    direction: outcome === 'pass' ? 'pass' : idx % 3 === 0 ? 'short' : 'long',
    setupTag,
    entryTime: 1735000000 + idx * 900,
    entryPrice: 95000,
    riskPct: 1,
    feeBps: 6,
    outcome,
    rMultiple,
    regime,
    session,
    createdAt: new Date(1735000000000 + idx * 900_000).toISOString(),
  }));
})();

interface GroupRow {
  key: string;
  count: number;
  wins: number;
  totalR: number;
  avgR: number;
  winRate: number;
}

function groupBy(trades: PaperTrade[], picker: (t: PaperTrade) => string): GroupRow[] {
  const map = new Map<string, { count: number; wins: number; totalR: number }>();
  for (const t of trades) {
    const k = picker(t);
    const cur = map.get(k) ?? { count: 0, wins: 0, totalR: 0 };
    cur.count++;
    if (t.outcome === 'win') cur.wins++;
    cur.totalR += t.rMultiple;
    map.set(k, cur);
  }
  return Array.from(map.entries())
    .map(([key, v]) => ({
      key,
      count: v.count,
      wins: v.wins,
      totalR: v.totalR,
      avgR: v.count > 0 ? v.totalR / v.count : 0,
      winRate: v.count > 0 ? (v.wins / v.count) * 100 : 0,
    }))
    .sort((a, b) => b.totalR - a.totalR);
}

interface Props {
  trades: PaperTrade[];
  onOpenSandbox: () => void;
}

export function BacktestStatsLab({ trades, onOpenSandbox }: Props) {
  const [useDemo, setUseDemo] = useState(false);

  const sourceTrades = useDemo ? DEMO_SAMPLE_TRADES : trades;

  const stats = useMemo(() => {
    const ordered = [...sourceTrades].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const executed = ordered.filter((t) => t.direction !== 'pass' && t.outcome !== 'pass' && t.outcome !== 'open');
    const passes = ordered.filter((t) => t.direction === 'pass' || t.outcome === 'pass');
    const wins = executed.filter((t) => t.outcome === 'win');
    const grossWinR = executed.reduce((s, t) => s + (t.rMultiple > 0 ? t.rMultiple : 0), 0);
    const grossLossR = Math.abs(executed.reduce((s, t) => s + (t.rMultiple < 0 ? t.rMultiple : 0), 0));
    const totalR = executed.reduce((s, t) => s + t.rMultiple, 0);
    const avgR = executed.length > 0 ? totalR / executed.length : 0;
    const winRate = executed.length > 0 ? (wins.length / executed.length) * 100 : 0;
    const profitFactor = grossLossR > 0 ? grossWinR / grossLossR : grossWinR > 0 ? Infinity : 0;

    let cum = 0;
    let peak = 0;
    let maxDdR = 0;
    const curve = [0];
    for (const t of executed) {
      cum += t.rMultiple;
      if (cum > peak) peak = cum;
      const dd = peak - cum;
      if (dd > maxDdR) maxDdR = dd;
      curve.push(cum);
    }

    const sampleStatus =
      executed.length >= 50
        ? { label: 'Usable Baseline', tone: 'pill-live' }
        : executed.length >= 30
        ? { label: 'Forming Signal (Wide CI)', tone: 'pill-warn' }
        : executed.length >= 15
        ? { label: 'Early Hint Only', tone: 'pill-warn' }
        : { label: 'Noise (< 15 Trades)', tone: 'pill-bear' };

    return {
      executed,
      passes,
      totalR,
      avgR,
      winRate,
      profitFactor,
      maxDdR,
      curve,
      sampleStatus,
      bySetup: groupBy(executed, (t) => t.setupTag || 'Untagged'),
      bySymbol: groupBy(executed, (t) => t.symbol || 'Unknown'),
      byRegime: groupBy(executed, (t) => t.regime || 'Unlabeled'),
      bySession: groupBy(executed, (t) => t.session || 'Unlabeled'),
    };
  }, [sourceTrades]);

  const W = 640;
  const H = 190;
  const padL = 44;
  const padR = 16;
  const padT = 16;
  const padB = 24;
  const minR = Math.min(-2, ...stats.curve);
  const maxR = Math.max(4, ...stats.curve);
  const xPos = (i: number) => padL + (i / Math.max(1, stats.curve.length - 1)) * (W - padL - padR);
  const yPos = (v: number) => padT + ((maxR - v) / Math.max(1, maxR - minR)) * (H - padT - padB);
  const curvePath = stats.curve.map((v, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <TryThisCard
        steps={[
          'If you have fewer than 15 Blind Replay trades, toggle "Preview Demo Sample (40)" to see what honest edge analysis looks like.',
          'In the Market Regime table, compare Clean Trend vs. Choppy Range — notice how one filter flips the entire equity curve!',
          'Return to Chart Sandbox and log 30+ real Coinbase Replay trades across different regimes to replace the demo.',
        ]}
      />

      <div className="panel">
        <div className="panel-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="panel-title">Honest Edge Dashboard</span>
              <span className={`pill ${stats.sampleStatus.tone}`} style={{ fontSize: 10.5 }}>
                {stats.sampleStatus.label}
              </span>
              {useDemo && (
                <span className="pill pill-warn" style={{ fontSize: 10.5 }}>
                  <FlaskConical size={11} /> SYNTHETIC DEMO SAMPLE
                </span>
              )}
            </div>
            <div className="panel-sub">
              {useDemo
                ? 'Showing a synthetic 40-decision example (34 executed, 6 Pass) — NOT your real journal.'
                : 'Wired directly to your offline Blind Replay trade journal (fees included).'}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${useDemo ? 'btn-primary' : ''}`}
              onClick={() => setUseDemo((d) => !d)}
            >
              <FlaskConical size={13} />
              {useDemo ? 'Show My Journal' : 'Preview Demo (40)'}
            </button>
            <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
              Log Replay Trade <ArrowRight size={13} />
            </button>
          </div>
        </div>

        <div className="stats-strip-4">
          <div className="stat-box">
            <div className="stat-label">Executed / Passes</div>
            <div className="stat-val mono">{stats.executed.length} <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>/ {stats.passes.length} pass</span></div>
            <div className="stat-sub">Goal: 30–50+ executed</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Win Rate (excl. Pass)</div>
            <div className="stat-val mono">{stats.winRate.toFixed(0)}%</div>
            <div className="stat-sub">
              PF: {stats.profitFactor === Infinity ? '∞' : stats.profitFactor.toFixed(2)}
            </div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Expectancy (Avg Net R)</div>
            <div className="stat-val mono" style={{ color: stats.avgR >= 0 ? 'var(--bull)' : 'var(--bear)' }}>
              {stats.avgR >= 0 ? '+' : ''}{stats.avgR.toFixed(2)}R
            </div>
            <div className="stat-sub">Total: {stats.totalR >= 0 ? '+' : ''}{stats.totalR.toFixed(2)}R</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Max Drawdown</div>
            <div className="stat-val mono" style={{ color: stats.maxDdR >= 6 ? 'var(--bear)' : 'var(--text)' }}>
              -{stats.maxDdR.toFixed(2)}R
            </div>
            <div className="stat-sub">At 1% risk ≈ -{(100 - Math.pow(0.99, stats.maxDdR) * 100).toFixed(1)}% compounded</div>
          </div>
        </div>

        {/* Cumulative R Equity Curve */}
        <div style={{ padding: '12px 16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
          {stats.executed.length === 0 ? (
            <div className="empty-state" style={{ padding: '36px 20px' }}>
              <BarChart3 size={22} style={{ color: 'var(--text-muted)', marginBottom: 8 }} />
              <p>No executed Replay trades yet — log trades in <strong>Chart Sandbox → Blind Replay Mode</strong>, or click <strong>Preview Demo (40)</strong> above.</p>
            </div>
          ) : (
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block', maxHeight: 220 }} aria-label="Cumulative R equity curve">
              {[minR, 0, maxR].map((lv) => (
                <g key={lv}>
                  <line x1={padL} x2={W - padR} y1={yPos(lv)} y2={yPos(lv)} stroke="var(--border-strong)" strokeWidth={lv === 0 ? 1.2 : 0.7} strokeDasharray={lv === 0 ? '4 4' : undefined} />
                  <text x={padL - 6} y={yPos(lv) + 3.5} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                    {lv > 0 ? `+${lv.toFixed(0)}R` : `${lv.toFixed(0)}R`}
                  </text>
                </g>
              ))}
              <path d={curvePath} fill="none" stroke={stats.totalR >= 0 ? 'var(--bull)' : 'var(--bear)'} strokeWidth={2.4} strokeLinejoin="round" />
              <text x={padL} y={H - 5} fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">Start (0R)</text>
              <text x={W - padR} y={H - 5} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                Trade {stats.executed.length} · Net after fees
              </text>
            </svg>
          )}
        </div>
      </div>

      {/* Breakdown Tables */}
      {stats.executed.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
          <div className="panel panel-pad">
            <h3 className="panel-title" style={{ marginBottom: 10 }}>By Setup Tag</h3>
            <table className="data-table">
              <thead><tr><th>Setup</th><th>N</th><th>WR</th><th>Net R</th></tr></thead>
              <tbody className="mono">
                {stats.bySetup.map((r) => (
                  <tr key={r.key}>
                    <td style={{ fontFamily: 'var(--font-sans)', fontSize: 12 }}>{r.key}</td>
                    <td>{r.count}</td>
                    <td>{r.winRate.toFixed(0)}%</td>
                    <td style={{ color: r.totalR >= 0 ? 'var(--bull)' : 'var(--bear)', fontWeight: 600 }}>
                      {r.totalR >= 0 ? '+' : ''}{r.totalR.toFixed(2)}R
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="panel panel-pad">
            <h3 className="panel-title" style={{ marginBottom: 10 }}>By Market Regime</h3>
            <table className="data-table">
              <thead><tr><th>Regime</th><th>N</th><th>WR</th><th>Net R</th></tr></thead>
              <tbody className="mono">
                {stats.byRegime.map((r) => (
                  <tr key={r.key}>
                    <td style={{ fontFamily: 'var(--font-sans)', fontSize: 12 }}>{r.key}</td>
                    <td>{r.count}</td>
                    <td>{r.winRate.toFixed(0)}%</td>
                    <td style={{ color: r.totalR >= 0 ? 'var(--bull)' : 'var(--bear)', fontWeight: 600 }}>
                      {r.totalR >= 0 ? '+' : ''}{r.totalR.toFixed(2)}R
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="panel panel-pad">
            <h3 className="panel-title" style={{ marginBottom: 10 }}>By Session</h3>
            <table className="data-table">
              <thead><tr><th>Session</th><th>N</th><th>WR</th><th>Net R</th></tr></thead>
              <tbody className="mono">
                {stats.bySession.map((r) => (
                  <tr key={r.key}>
                    <td style={{ fontFamily: 'var(--font-sans)', fontSize: 12 }}>{r.key}</td>
                    <td>{r.count}</td>
                    <td>{r.winRate.toFixed(0)}%</td>
                    <td style={{ color: r.totalR >= 0 ? 'var(--bull)' : 'var(--bear)', fontWeight: 600 }}>
                      {r.totalR >= 0 ? '+' : ''}{r.totalR.toFixed(2)}R
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="panel panel-pad">
            <h3 className="panel-title" style={{ marginBottom: 10 }}>By Symbol</h3>
            <table className="data-table">
              <thead><tr><th>Market</th><th>N</th><th>WR</th><th>Net R</th></tr></thead>
              <tbody className="mono">
                {stats.bySymbol.map((r) => (
                  <tr key={r.key}>
                    <td style={{ fontFamily: 'var(--font-sans)', fontSize: 12 }}>{r.key}</td>
                    <td>{r.count}</td>
                    <td>{r.winRate.toFixed(0)}%</td>
                    <td style={{ color: r.totalR >= 0 ? 'var(--bull)' : 'var(--bear)', fontWeight: 600 }}>
                      {r.totalR >= 0 ? '+' : ''}{r.totalR.toFixed(2)}R
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
