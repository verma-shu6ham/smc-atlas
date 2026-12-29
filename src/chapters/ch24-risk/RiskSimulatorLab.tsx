import { useMemo, useState } from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import { TryThisCard } from '../../components/lesson/TryThisCard';

// Simple deterministic PRNG (Mulberry32) so Monte Carlo curves are reproducible & fast
function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

interface PathResult {
  points: number[];
  finalEq: number;
  maxDdPct: number;
  maxLossStreak: number;
}

function runMonteCarlo(
  winRatePct: number,
  rewardR: number,
  riskPct: number,
  trades: number,
  feeR: number,
  seed: number,
  runs = 100
): {
  paths: PathResult[];
  medianEq: number;
  p10Eq: number;
  p90Eq: number;
  medianDd: number;
  worstDd: number;
  ruin25Pct: number;
  ruin50Pct: number;
  expectancyR: number;
} {
  const rand = mulberry32(seed);
  const p = winRatePct / 100;
  const f = riskPct / 100;
  const paths: PathResult[] = [];

  for (let r = 0; r < runs; r++) {
    let eq = 100;
    let peak = 100;
    let maxDd = 0;
    let streak = 0;
    let maxStreak = 0;
    const pts = [100];

    for (let i = 0; i < trades; i++) {
      if (eq <= 0) {
        pts.push(0);
        continue;
      }
      const won = rand() < p;
      const netR = (won ? rewardR : -1) - feeR;
      eq = Math.max(0, eq * (1 + f * netR));
      if (eq > peak) peak = eq;
      const dd = peak > 0 ? ((peak - eq) / peak) * 100 : 100;
      if (dd > maxDd) maxDd = dd;
      if (won) streak = 0;
      else {
        streak++;
        if (streak > maxStreak) maxStreak = streak;
      }
      pts.push(eq);
    }
    paths.push({ points: pts, finalEq: eq, maxDdPct: maxDd, maxLossStreak: maxStreak });
  }

  const finals = paths.map((x) => x.finalEq).sort((a, b) => a - b);
  const dds = paths.map((x) => x.maxDdPct).sort((a, b) => a - b);
  const ruin25 = (paths.filter((x) => x.maxDdPct >= 25).length / runs) * 100;
  const ruin50 = (paths.filter((x) => x.maxDdPct >= 50).length / runs) * 100;
  const expectancyR = p * rewardR - (1 - p) * 1 - feeR;

  return {
    paths,
    medianEq: finals[Math.floor(runs * 0.5)],
    p10Eq: finals[Math.floor(runs * 0.1)],
    p90Eq: finals[Math.floor(runs * 0.9)],
    medianDd: dds[Math.floor(runs * 0.5)],
    worstDd: dds[runs - 1],
    ruin25Pct: ruin25,
    ruin50Pct: ruin50,
    expectancyR,
  };
}

export function RiskSimulatorLab() {
  // Position Sizing state
  const [currency, setCurrency] = useState<'₹' | '$'>('₹');
  const [balance, setBalance] = useState(100000);
  const [riskPct, setRiskPct] = useState(1);
  const [entryPrice, setEntryPrice] = useState(25000);
  const [stopLoss, setStopLoss] = useState(24850);
  const [feeBps, setFeeBps] = useState(6);

  // Monte Carlo state
  const [winRate, setWinRate] = useState(40);
  const [rewardR, setRewardR] = useState(3);
  const [sampleTrades, setSampleTrades] = useState(60);
  const [seed, setSeed] = useState(42);

  const stopDist = Math.abs(entryPrice - stopLoss);
  const riskCash = balance * (riskPct / 100);
  const qty = stopDist > 0 ? riskCash / stopDist : 0;
  const notional = qty * entryPrice;
  const leverage = balance > 0 ? notional / balance : 0;
  const feeCash = notional * (feeBps / 10000);
  const feeR = riskCash > 0 ? feeCash / riskCash : 0;
  const breakevenWr = rewardR > feeR ? ((1 + feeR) / (1 + rewardR)) * 100 : 100;

  const mc = useMemo(
    () => runMonteCarlo(winRate, rewardR, riskPct, sampleTrades, feeR, seed, 100),
    [winRate, rewardR, riskPct, sampleTrades, feeR, seed]
  );

  // Chart scaling for SVG (includes highlighted median + worst paths so nothing clips)
  const W = 640;
  const H = 220;
  const padL = 46;
  const padR = 14;
  const padT = 16;
  const padB = 26;
  const sortedByFinal = [...mc.paths].sort((a, b) => a.finalEq - b.finalEq);
  const worstPath = sortedByFinal[0];
  const medPath = sortedByFinal[Math.floor(sortedByFinal.length / 2)];
  const allVals = [...mc.paths.slice(0, 25), worstPath, medPath].flatMap((p) => p.points);
  const minY = Math.min(50, ...allVals);
  const maxY = Math.max(120, Math.min(400, ...allVals));
  const xPos = (idx: number) => padL + (idx / Math.max(1, sampleTrades)) * (W - padL - padR);
  const yPos = (val: number) => {
    const clamped = Math.max(minY, Math.min(maxY, val));
    return padT + ((maxY - clamped) / Math.max(1, maxY - minY)) * (H - padT - padB);
  };

  const applyPreset = (label: 'sniper' | 'scalp' | 'danger') => {
    if (label === 'sniper') {
      setWinRate(40);
      setRewardR(3);
      setRiskPct(1);
    } else if (label === 'scalp') {
      setWinRate(75);
      setRewardR(0.5);
      setRiskPct(1);
    } else {
      setWinRate(45);
      setRewardR(2);
      setRiskPct(5);
    }
  };

  // Precomputed 10-loss streak comparison
  const streakRows = [0.5, 1, 2, 5].map((r) => {
    const left = Math.pow(1 - r / 100, 10) * 100;
    const dd = 100 - left;
    const recover = ((100 / left) - 1) * 100;
    return { risk: r, dd, recover };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <TryThisCard
        steps={[
          'Click "40% WR · 3R (1% Risk)" vs. "75% WR · 0.5R" — compare Expectancy & Median Equity after fees.',
          'Click "5% Risk (Danger)" and watch how many of the 100 simulated traders suffer a −25% or −50% drawdown even with a WINNING edge!',
          'Tighten Stop-Loss from 24,850 to 24,970 in the calculator and watch Fee Drag (in R) explode.',
        ]}
      />

      {/* Monte Carlo Expectancy Lab */}
      <div className="panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">Expectancy &amp; 100-Path Drawdown Simulator</div>
            <div className="panel-sub">See how risk %, win rate, R:R, and fee drag behave across {sampleTrades} trades</div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-sm" onClick={() => applyPreset('sniper')}>40% · 3R</button>
            <button type="button" className="btn btn-sm" onClick={() => applyPreset('scalp')}>75% · 0.5R</button>
            <button type="button" className="btn btn-sm" onClick={() => applyPreset('danger')}>5% Risk</button>
            <button type="button" className="btn btn-sm btn-primary" onClick={() => setSeed((s) => s + 1)}>
              <RefreshCw size={12} /> Resimulate
            </button>
          </div>
        </div>

        <div style={{ padding: '14px 16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14, borderBottom: '1px solid var(--border)' }}>
          <div className="slider-item">
            <label><span>Win Rate</span><span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>{winRate}%</span></label>
            <input type="range" min={15} max={85} step={1} value={winRate} onChange={(e) => setWinRate(Number(e.target.value))} />
          </div>
          <div className="slider-item">
            <label><span>Avg Reward (R)</span><span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>{rewardR.toFixed(1)}R</span></label>
            <input type="range" min={0.3} max={5} step={0.1} value={rewardR} onChange={(e) => setRewardR(Number(e.target.value))} />
          </div>
          <div className="slider-item">
            <label><span>Risk / Trade</span><span className="mono" style={{ color: riskPct >= 3 ? 'var(--bear)' : 'var(--accent)', fontWeight: 600 }}>{riskPct.toFixed(1)}%</span></label>
            <input type="range" min={0.2} max={6} step={0.1} value={riskPct} onChange={(e) => setRiskPct(Number(e.target.value))} />
          </div>
          <div className="slider-item">
            <label><span>Trades in Sample</span><span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>{sampleTrades}</span></label>
            <input type="range" min={20} max={120} step={10} value={sampleTrades} onChange={(e) => setSampleTrades(Number(e.target.value))} />
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="stats-strip-4">
          <div className="stat-box">
            <div className="stat-label">Expectancy / Trade</div>
            <div className="stat-val mono" style={{ color: mc.expectancyR >= 0 ? 'var(--bull)' : 'var(--bear)' }}>
              {mc.expectancyR >= 0 ? '+' : ''}{mc.expectancyR.toFixed(2)}R
            </div>
            <div className="stat-sub">Break-even WR: {breakevenWr.toFixed(0)}%</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Median Equity (start 100)</div>
            <div className="stat-val mono" style={{ color: mc.medianEq >= 100 ? 'var(--bull)' : 'var(--bear)' }}>
              {mc.medianEq.toFixed(1)}
            </div>
            <div className="stat-sub">10th–90th: {mc.p10Eq.toFixed(0)} → {mc.p90Eq.toFixed(0)}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Median / Worst DD</div>
            <div className="stat-val mono" style={{ color: mc.medianDd >= 20 ? 'var(--bear)' : 'var(--text)' }}>
              -{mc.medianDd.toFixed(1)}%
            </div>
            <div className="stat-sub">Worst run: -{mc.worstDd.toFixed(1)}%</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Paths Hitting −25% DD</div>
            <div className="stat-val mono" style={{ color: mc.ruin25Pct >= 15 ? 'var(--bear)' : 'var(--bull)' }}>
              {mc.ruin25Pct.toFixed(0)}%
            </div>
            <div className="stat-sub">Hitting −50% DD: {mc.ruin50Pct.toFixed(0)}%</div>
          </div>
        </div>

        {/* SVG Equity Curve Fan */}
        <div style={{ padding: '12px 16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block', maxHeight: 240 }} aria-label="100 simulated equity paths">
            {[minY, 100, maxY].map((lv) => (
              <g key={lv}>
                <line x1={padL} x2={W - padR} y1={yPos(lv)} y2={yPos(lv)} stroke="var(--border-strong)" strokeWidth={lv === 100 ? 1.2 : 0.7} strokeDasharray={lv === 100 ? '4 4' : undefined} />
                <text x={padL - 6} y={yPos(lv) + 3.5} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                  {Math.round(lv)}
                </text>
              </g>
            ))}

            {mc.paths.slice(0, 25).map((p, idx) => {
              const d = p.points.map((v, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');
              const col = p.finalEq >= 100 ? 'var(--bull)' : 'var(--bear)';
              return <path key={idx} d={d} fill="none" stroke={col} strokeWidth={1.1} opacity={0.28} />;
            })}

            {/* Highlight median and worst runs (already included in y-axis bounds) */}
            <path
              d={worstPath.points.map((v, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ')}
              fill="none"
              stroke="var(--bear)"
              strokeWidth={2}
              opacity={0.9}
            />
            <path
              d={medPath.points.map((v, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ')}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={2.4}
            />

            <text x={padL} y={H - 6} fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">Trade 0</text>
            <text x={W - padR} y={H - 6} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">Trade {sampleTrades} · Gold = Median · Red = Worst</text>
          </svg>
        </div>
      </div>

      {/* Bottom Split: Position Sizing Calculator + 10-Loss Streak Reality Table */}
      <div className="two-col-even">
        <div className="panel panel-pad">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <h3 className="panel-title">Position Sizing Calculator</h3>
              <p className="panel-sub">Exact units, notional leverage &amp; honest fee drag</p>
            </div>
            <div className="segmented">
              <button type="button" className={`seg-btn mono ${currency === '₹' ? 'active' : ''}`} onClick={() => setCurrency('₹')}>₹</button>
              <button type="button" className={`seg-btn mono ${currency === '$' ? 'active' : ''}`} onClick={() => setCurrency('$')}>$</button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <label className="ticket-field">
              Account Balance ({currency})
              <input className="ticket-input mono" type="number" min={100} value={balance} onChange={(e) => setBalance(Math.max(100, Number(e.target.value)))} />
            </label>
            <label className="ticket-field">
              Round-Trip Fee/Slip (bps)
              <input className="ticket-input mono" type="number" min={0} max={100} value={feeBps} onChange={(e) => setFeeBps(Math.max(0, Number(e.target.value)))} />
            </label>
            <label className="ticket-field">
              Entry Price
              <input className="ticket-input mono" type="number" step="0.01" value={entryPrice} onChange={(e) => setEntryPrice(Number(e.target.value))} />
            </label>
            <label className="ticket-field">
              Stop-Loss Price
              <input className="ticket-input mono" type="number" step="0.01" value={stopLoss} onChange={(e) => setStopLoss(Number(e.target.value))} />
            </label>
          </div>

          <div className="calc-summary mono" style={{ marginTop: 12 }}>
            <div><span>1R Max Risk ({riskPct.toFixed(1)}%)</span><strong>{currency}{riskCash.toFixed(0)}</strong></div>
            <div><span>Stop Distance</span><strong>{stopDist.toFixed(2)} ({entryPrice > 0 ? ((stopDist / entryPrice) * 100).toFixed(2) : '0.00'}%)</strong></div>
            <div><span>Position Size (Units)</span><strong>{qty.toFixed(qty >= 10 ? 2 : 4)}</strong></div>
            <div>
              <span>Notional / Leverage</span>
              <strong style={{ color: leverage > 1 ? 'var(--accent)' : 'var(--bull)' }}>
                {currency}{Math.round(notional).toLocaleString()} ({leverage.toFixed(2)}×)
              </strong>
            </div>
            <div>
              <span>Fee Drag (in R)</span>
              <strong style={{ color: feeR >= 0.25 ? 'var(--bear)' : feeR >= 0.12 ? 'var(--accent)' : 'var(--bull)' }}>
                -{feeR.toFixed(2)}R ({currency}{feeCash.toFixed(0)})
              </strong>
            </div>
          </div>
          {leverage > 1 && (
            <div className="feedback-line" style={{ marginTop: 10, display: 'flex', gap: 6, alignItems: 'flex-start', borderColor: 'var(--accent)', fontSize: 12 }}>
              <ShieldAlert size={14} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              <span>
                Uses <strong>{leverage.toFixed(2)}× leverage</strong> (margin required). Index/F&amp;O contracts (e.g., NIFTY) trade in <strong>whole lot multiples</strong> — never fractional units.
              </span>
            </div>
          )}
          {feeR >= 0.25 && (
            <div className="feedback-line err" style={{ marginTop: 10, display: 'flex', gap: 6, alignItems: 'center' }}>
              <ShieldAlert size={14} style={{ flexShrink: 0 }} />
              <span>Stop is too tight vs. fees — {Math.round(feeR * 100)}% of 1R is lost before price moves!</span>
            </div>
          )}
        </div>

        <div className="panel panel-pad">
          <h3 className="panel-title">What a 10-Loss Streak Does</h3>
          <p className="panel-sub" style={{ marginBottom: 12 }}>At 45% WR, a 10-loss streak happens ~5.8% over 60 trades — rising to ~68.2% over 1,000 trades.</p>

          <table className="data-table">
            <thead>
              <tr>
                <th>Risk / Trade</th>
                <th>Account Drop</th>
                <th>Gain Needed to Recover</th>
              </tr>
            </thead>
            <tbody className="mono">
              {streakRows.map((row) => (
                <tr key={row.risk}>
                  <td style={{ fontWeight: 600, color: row.risk >= 5 ? 'var(--bear)' : 'var(--text)' }}>{row.risk}%</td>
                  <td style={{ color: row.dd >= 25 ? 'var(--bear)' : row.dd >= 12 ? 'var(--accent)' : 'var(--bull)' }}>
                    -{row.dd.toFixed(1)}%
                  </td>
                  <td>+{row.recover.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 12, lineHeight: 1.5 }}>
            Rule of thumb: stay between <strong>0.5%–1.0%</strong> while learning. Survival keeps psychology calm enough to follow your rules without revenge sizing.
          </p>
        </div>
      </div>
    </div>
  );
}
