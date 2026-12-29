import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import { findLiquiditySweeps } from '../../detectors/liquidity';
import { loadMarketSeries, SYMBOLS } from '../../lib/marketApi';
import type { MarketSeries, OHLCV } from '../../types/market';

function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

interface SimStats {
  label: string;
  color: string;
  trades: number;
  wins: number;
  winRate: number;
  profitFactor: number;
  totalR: number;
  avgR: number;
  curve: number[];
}

function calcAtr(candles: OHLCV[], idx: number, period = 14): number {
  const start = Math.max(1, idx - period + 1);
  let sum = 0;
  let n = 0;
  for (let i = start; i <= idx; i++) {
    const c = candles[i];
    const p = candles[i - 1].close;
    sum += Math.max(c.high - c.low, Math.abs(c.high - p), Math.abs(c.low - p));
    n++;
  }
  return n > 0 ? sum / n : Math.max(candles[idx].high - candles[idx].low, candles[idx].close * 0.005);
}

/**
 * Evaluates a trade forward conservatively (SL checked before TP on same bar) with round-trip fees.
 */
function resolveTrade(
  candles: OHLCV[],
  entryIdx: number,
  dir: 'long' | 'short',
  sl: number,
  tp: number,
  feeBps: number
): { exitIdx: number; r: number; won: boolean } {
  const entry = candles[entryIdx].close;
  const riskDist = Math.max(Math.abs(entry - sl), entry * 0.0005);
  const feeR = (entry * (feeBps / 10000)) / riskDist;

  for (let j = entryIdx + 1; j < candles.length; j++) {
    const bar = candles[j];
    if (dir === 'long') {
      if (bar.low <= sl) {
        const fill = bar.open <= sl ? bar.open : sl;
        return { exitIdx: j, r: (fill - entry) / riskDist - feeR, won: false };
      }
      if (bar.high >= tp) return { exitIdx: j, r: (tp - entry) / riskDist - feeR, won: true };
    } else {
      if (bar.high >= sl) {
        const fill = bar.open >= sl ? bar.open : sl;
        return { exitIdx: j, r: (entry - fill) / riskDist - feeR, won: false };
      }
      if (bar.low <= tp) return { exitIdx: j, r: (entry - tp) / riskDist - feeR, won: true };
    }
  }
  // Exit on final bar close if still open
  const last = candles[candles.length - 1].close;
  const raw = dir === 'long' ? (last - entry) / riskDist : (entry - last) / riskDist;
  return { exitIdx: candles.length - 1, r: raw - feeR, won: raw - feeR > 0 };
}

function summarize(label: string, color: string, rs: { r: number; won: boolean }[]): SimStats {
  let wins = 0;
  let grossWin = 0;
  let grossLoss = 0;
  let cum = 0;
  const curve = [0];
  for (const x of rs) {
    if (x.won) wins++;
    if (x.r > 0) grossWin += x.r;
    else grossLoss += Math.abs(x.r);
    cum += x.r;
    curve.push(cum);
  }
  return {
    label,
    color,
    trades: rs.length,
    wins,
    winRate: rs.length > 0 ? (wins / rs.length) * 100 : 0,
    profitFactor: grossLoss > 0 ? grossWin / grossLoss : grossWin > 0 ? Infinity : 0,
    totalR: cum,
    avgR: rs.length > 0 ? cum / rs.length : 0,
    curve,
  };
}

export function BaselineCompareLab() {
  const [symbol, setSymbol] = useState('BTCUSD');
  const [targetR, setTargetR] = useState(2);
  const [feeBps, setFeeBps] = useState(6);
  const [matchStopWidth, setMatchStopWidth] = useState(false);
  const [seed, setSeed] = useState(7);
  const [series, setSeries] = useState<MarketSeries | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const abortRef = useRef<AbortController | null>(null);
  const reqIdRef = useRef(0);

  const loadData = useCallback(async (sym: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const reqId = ++reqIdRef.current;

    setLoading(true);
    setWarning(null);
    try {
      const meta = SYMBOLS.find((s) => s.id === sym);
      const depth = meta?.feed === 'coinbase' ? 1200 : 240;
      const res = await loadMarketSeries(sym, '15m', false, depth, undefined, controller.signal);
      if (reqId !== reqIdRef.current || controller.signal.aborted) return;
      setSeries(res.series);
      if (res.warning) setWarning(res.warning);
    } catch {
      if (reqId !== reqIdRef.current || controller.signal.aborted) return;
      try {
        const fallback = await loadMarketSeries('NIFTY50', '15m', false, 240, undefined, controller.signal);
        if (reqId !== reqIdRef.current || controller.signal.aborted) return;
        setSeries(fallback.series);
        setWarning('Live feed unreachable — comparing on offline NIFTY 50 snapshot.');
      } catch {
        // Ignore aborted fallback
      }
    } finally {
      if (reqId === reqIdRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData(symbol);
    return () => abortRef.current?.abort();
  }, [symbol, loadData]);

  const results = useMemo(() => {
    const candles = series?.candles ?? [];
    if (candles.length < 40) return null;

    // 1. SMC Rule: Sweep + Rejection (no look-ahead via findLiquiditySweeps)
    const sweeps = findLiquiditySweeps(candles, 2, 35);
    const timeToIdx = new Map(candles.map((c, i) => [c.time, i]));
    const smcRs: { r: number; won: boolean }[] = [];
    let busyUntil = 0;
    for (const sw of sweeps) {
      const idx = timeToIdx.get(sw.sweepTime);
      if (idx === undefined || idx < busyUntil || idx >= candles.length - 2) continue;
      const entry = candles[idx].close;
      const dir: 'long' | 'short' = sw.side === 'SSL' ? 'long' : 'short';
      const atr = calcAtr(candles, idx, 14);
      const sl = matchStopWidth
        ? dir === 'long'
          ? entry - atr * 1.5
          : entry + atr * 1.5
        : dir === 'long'
        ? sw.sweepPrice - atr * 0.15
        : sw.sweepPrice + atr * 0.15;
      const risk = Math.abs(entry - sl);
      if (risk <= entry * 0.0008) continue;
      const tp = dir === 'long' ? entry + risk * targetR : entry - risk * targetR;
      const res = resolveTrade(candles, idx, dir, sl, tp, feeBps);
      smcRs.push({ r: res.r, won: res.won });
      busyUntil = res.exitIdx + 1;
    }

    // 2. Dumb Baseline A: 20-bar breakout
    const brkRs: { r: number; won: boolean }[] = [];
    busyUntil = 20;
    for (let i = 20; i < candles.length - 2; i++) {
      if (i < busyUntil) continue;
      const prev20 = candles.slice(i - 20, i);
      const hi = Math.max(...prev20.map((b) => b.high));
      const lo = Math.min(...prev20.map((b) => b.low));
      const c = candles[i].close;
      let dir: 'long' | 'short' | null = null;
      if (c > hi) dir = 'long';
      else if (c < lo) dir = 'short';
      if (!dir) continue;
      const dist = calcAtr(candles, i, 14) * 1.5;
      const sl = dir === 'long' ? c - dist : c + dist;
      const tp = dir === 'long' ? c + dist * targetR : c - dist * targetR;
      const res = resolveTrade(candles, i, dir, sl, tp, feeBps);
      brkRs.push({ r: res.r, won: res.won });
      busyUntil = res.exitIdx + 1;
    }

    // 3. Dumb Baseline B: Random coin-flip entries (same frequency approx)
    const rand = mulberry32(seed);
    const rndRs: { r: number; won: boolean }[] = [];
    busyUntil = 20;
    const entryProb = Math.min(0.25, Math.max(0.05, smcRs.length / Math.max(1, candles.length / 4)));
    for (let i = 20; i < candles.length - 2; i++) {
      if (i < busyUntil || rand() > entryProb) continue;
      const dir: 'long' | 'short' = rand() < 0.5 ? 'long' : 'short';
      const c = candles[i].close;
      const dist = calcAtr(candles, i, 14) * 1.5;
      const sl = dir === 'long' ? c - dist : c + dist;
      const tp = dir === 'long' ? c + dist * targetR : c - dist * targetR;
      const res = resolveTrade(candles, i, dir, sl, tp, feeBps);
      rndRs.push({ r: res.r, won: res.won });
      busyUntil = res.exitIdx + 1;
    }

    return [
      summarize('SMC · Sweep + Rejection', 'var(--bull)', smcRs),
      summarize('Baseline · 20-Bar Breakout', 'var(--accent)', brkRs),
      summarize('Baseline · Random Coin-Flip', '#4B91D6', rndRs),
    ];
  }, [series, targetR, feeBps, matchStopWidth, seed]);

  // SVG scaling
  const W = 640;
  const H = 205;
  const padL = 44;
  const padR = 14;
  const padT = 16;
  const padB = 24;
  const allVals = results ? results.flatMap((s) => s.curve) : [0];
  const minR = Math.min(-2, ...allVals);
  const maxR = Math.max(4, ...allVals);
  const maxLen = results ? Math.max(2, ...results.map((s) => s.curve.length)) : 2;
  const xPos = (idx: number) => padL + (idx / Math.max(1, maxLen - 1)) * (W - padL - padR);
  const yPos = (val: number) => padT + ((maxR - val) / Math.max(1, maxR - minR)) * (H - padT - padB);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <TryThisCard
        steps={[
          'Compare SMC Sweeps directly against the 20-Bar Breakout AND Random Coin-Flip on the exact same fees & R:R.',
          'Click "Reseed Coin-Flip" 3–4 times — watch how easily randomness can tie or beat a mechanical rule on small samples!',
          'Raise Fee/Slip from 6 bps to 18 bps and watch EVERY system lose edge fast.',
        ]}
      />

      <div className="panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">SMC vs. Dumb Baselines (Honest Backtest)</div>
            <div className="panel-sub">
              {series ? `${series.displayName} · 15m (${series.candles.length} bars, ${series.freshness.toUpperCase()})` : 'Loading bars…'} · SL-first conservative fill
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <div className="segmented">
              {['BTCUSD', 'ETHUSD', 'NIFTY50', 'XAUUSD'].map((id) => (
                <button key={id} type="button" className={`seg-btn ${symbol === id ? 'active' : ''}`} onClick={() => setSymbol(id)}>
                  {id === 'BTCUSD' ? 'BTC' : id === 'ETHUSD' ? 'ETH' : id === 'NIFTY50' ? 'NIFTY' : 'GOLD'}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-sm btn-primary" onClick={() => setSeed((s) => s + 1)}>
              <RefreshCw size={12} /> Reseed Coin-Flip
            </button>
          </div>
        </div>

        {warning && (
          <div className="notice-banner">
            <AlertCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <span>{warning}</span>
          </div>
        )}

        <div style={{ padding: '12px 16px', display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
          <div className="slider-item" style={{ minWidth: 160 }}>
            <label><span>Target R:R</span><span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>{targetR.toFixed(1)}R</span></label>
            <input type="range" min={1} max={4} step={0.5} value={targetR} onChange={(e) => setTargetR(Number(e.target.value))} />
          </div>
          <div className="slider-item" style={{ minWidth: 160 }}>
            <label><span>Round-Trip Fee/Slip</span><span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>{feeBps} bps</span></label>
            <input type="range" min={0} max={25} step={1} value={feeBps} onChange={(e) => setFeeBps(Number(e.target.value))} />
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <input
              id="match-stop-width-cb"
              type="checkbox"
              checked={matchStopWidth}
              onChange={(e) => setMatchStopWidth(e.target.checked)}
            />
            <span>Match stop width (1.5× ATR on all 3)</span>
          </label>
        </div>
        <div style={{ padding: '6px 16px', fontSize: 11.5, color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', background: 'var(--surface-elevated)' }}>
          {matchStopWidth
            ? 'Stop widths matched at 1.5× ATR across all 3 rules — isolating entry-signal edge from fee drag.'
            : 'Default mode: SMC uses tight sweep-wick SL (0.15× ATR buffer → heavier fee drag in R) vs. 1.5× ATR on baselines. SL gaps fill at bar open.'}
        </div>

        {loading || !results ? (
          <div className="empty-state" style={{ padding: '50px 20px' }}>Running baseline simulation…</div>
        ) : (
          <>
            <div className="stats-grid-3" style={{ padding: '14px 16px' }}>
              {results.map((st) => (
                <div key={st.label} className="calc-summary">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 7, marginBottom: 4 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 3, background: st.color, flexShrink: 0 }} />
                    <strong style={{ fontSize: 12.5 }}>{st.label}</strong>
                  </div>
                  <div className="mono"><span>Trades</span><strong>{st.trades}</strong></div>
                  <div className="mono"><span>Win Rate</span><strong>{st.winRate.toFixed(0)}%</strong></div>
                  <div className="mono"><span>Profit Factor</span><strong>{st.profitFactor === Infinity ? '∞' : st.profitFactor.toFixed(2)}</strong></div>
                  <div className="mono">
                    <span>Net Total R</span>
                    <strong style={{ color: st.totalR >= 0 ? 'var(--bull)' : 'var(--bear)' }}>
                      {st.totalR >= 0 ? '+' : ''}{st.totalR.toFixed(2)}R
                    </strong>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ padding: '12px 16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block', maxHeight: 225 }} aria-label="SMC vs breakout vs random cumulative R comparison">
                {[minR, 0, maxR].map((lv) => (
                  <g key={lv}>
                    <line x1={padL} x2={W - padR} y1={yPos(lv)} y2={yPos(lv)} stroke="var(--border-strong)" strokeWidth={lv === 0 ? 1.2 : 0.7} strokeDasharray={lv === 0 ? '4 4' : undefined} />
                    <text x={padL - 6} y={yPos(lv) + 3.5} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                      {lv > 0 ? `+${lv.toFixed(0)}R` : `${lv.toFixed(0)}R`}
                    </text>
                  </g>
                ))}
                {results.map((st) => {
                  const d = st.curve
                    .map((v, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`)
                    .join(' ');
                  return <path key={st.label} d={d} fill="none" stroke={st.color} strokeWidth={2.2} strokeLinejoin="round" opacity={0.92} />;
                })}
                <text x={padL} y={H - 5} fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">Trade 0</text>
                <text x={W - padR} y={H - 5} textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                  {maxLen - 1} max trades · Net after {feeBps} bps
                </text>
              </svg>
            </div>
          </>
        )}
      </div>

      <div className="feedback-line" style={{ marginTop: 0 }}>
        <strong>Intellectual Honesty Check:</strong> On any single 240–1,200 bar window, variance can let a coin flip beat SMC or a breakout beat both. Never trust a pattern without testing across multiple regimes, realistic fees, and 50+ trades.
      </div>
    </div>
  );
}
