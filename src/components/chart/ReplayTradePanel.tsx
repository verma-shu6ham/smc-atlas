import { useEffect, useState } from 'react';
import { Ban, TrendingDown, TrendingUp, CheckCircle2, XCircle } from 'lucide-react';
import type { PaperTrade } from '../../types/curriculum';
import type { OHLCV } from '../../types/market';
import { formatPrice } from '../../lib/candleMath';

const SETUP_TAGS = [
  'Sweep + Rejection',
  'BOS Continuation',
  'CHoCH Reversal',
  'EQH / EQL Target',
  'Chop / Unclear',
];

interface Props {
  symbolLabel: string;
  timeframe: string;
  decimals: number;
  currentBar: OHLCV;
  openTrade: PaperTrade | null;
  lastClosedTrade: PaperTrade | null;
  onPlaceTrade: (trade: PaperTrade) => void;
  onCloseManual: () => void;
  onLogPass: (setupTag: string, note: string) => void;
  regimeLabel?: string;
  sessionLabel?: string;
  isPeeking?: boolean;
  maxRevealedIndex?: number;
}

const clampNum = (v: number, min: number, max: number, fallback: number) =>
  Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;

export function ReplayTradePanel({
  symbolLabel,
  timeframe,
  decimals,
  currentBar,
  openTrade,
  lastClosedTrade,
  onPlaceTrade,
  onCloseManual,
  onLogPass,
  regimeLabel,
  sessionLabel,
  isPeeking = false,
  maxRevealedIndex = 0,
}: Props) {
  const [direction, setDirection] = useState<'long' | 'short'>('long');
  const [setupTag, setSetupTag] = useState(SETUP_TAGS[0]);
  const [feeBps, setFeeBps] = useState(6); // 0.06% round-trip spread + fee default
  const [riskPct, setRiskPct] = useState(1);
  const [slInput, setSlInput] = useState('');
  const [tpInput, setTpInput] = useState('');
  const [note, setNote] = useState('');

  const entry = currentBar.close;
  const defaultDist = Math.max(Math.abs(currentBar.high - currentBar.low) * 1.6, entry * 0.004);

  const applyRMultiple = (rr: number, dir = direction) => {
    const sl = dir === 'long' ? entry - defaultDist : entry + defaultDist;
    const tp = dir === 'long' ? entry + defaultDist * rr : entry - defaultDist * rr;
    setSlInput(sl.toFixed(decimals));
    setTpInput(tp.toFixed(decimals));
  };

  // Seed sane initial SL/TP whenever Replay enters a new bar without an open trade
  useEffect(() => {
    if (!openTrade) {
      applyRMultiple(2, direction);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentBar.time, direction, openTrade?.id]);

  const slNum = parseFloat(slInput);
  const tpNum = parseFloat(tpInput);
  const validLong = direction === 'long' && Number.isFinite(slNum) && Number.isFinite(tpNum) && slNum < entry && tpNum > entry;
  const validShort = direction === 'short' && Number.isFinite(slNum) && Number.isFinite(tpNum) && slNum > entry && tpNum < entry;
  const isValid = validLong || validShort;

  const safeFeeBps = clampNum(feeBps, 0, 40, 6);
  const safeRiskPct = clampNum(riskPct, 0.25, 5, 1);

  const riskDist = isValid ? Math.abs(entry - slNum) : 0;
  const rewardDist = isValid ? Math.abs(tpNum - entry) : 0;
  const grossRR = riskDist > 0 ? rewardDist / riskDist : 0;
  const feeR = riskDist > 0 ? (entry * (safeFeeBps / 10000)) / riskDist : 0;
  const netTargetR = grossRR - feeR;

  const submitTrade = () => {
    if (!isValid || openTrade || isPeeking) return;
    const trade: PaperTrade = {
      id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      symbol: symbolLabel,
      timeframe,
      direction,
      setupTag,
      entryTime: currentBar.time,
      entryPrice: entry,
      stopLoss: slNum,
      takeProfit: tpNum,
      riskPct: safeRiskPct,
      feeBps: safeFeeBps,
      outcome: 'open',
      rMultiple: 0,
      regime: regimeLabel,
      session: sessionLabel,
      note: note.trim() || undefined,
      createdAt: new Date().toISOString(),
    };
    onPlaceTrade(trade);
    setNote('');
  };

  if (openTrade) {
    const unrealizedRaw =
      openTrade.direction === 'long'
        ? currentBar.close - openTrade.entryPrice
        : openTrade.entryPrice - currentBar.close;
    const openRisk = Math.max(Math.abs(openTrade.entryPrice - (openTrade.stopLoss ?? openTrade.entryPrice)), 1e-9);
    const liveR = unrealizedRaw / openRisk - (openTrade.entryPrice * (openTrade.feeBps / 10000)) / openRisk;

    return (
      <div className="panel panel-pad">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <h3 className="panel-title">Open Replay Position</h3>
          <span className={`pill ${openTrade.direction === 'long' ? 'pill-live' : 'pill-bear'} mono`}>
            {openTrade.direction.toUpperCase()}
          </span>
        </div>

        <div className="mono" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12, padding: '10px 12px', borderRadius: 8, background: 'var(--bg-subtle)', border: '1px solid var(--border)', marginBottom: 10 }}>
          <div><span style={{ color: 'var(--text-muted)' }}>Entry </span>{formatPrice(openTrade.entryPrice, decimals)}</div>
          <div><span style={{ color: 'var(--text-muted)' }}>Now </span>{formatPrice(currentBar.close, decimals)}</div>
          <div style={{ color: 'var(--bear)' }}><span>SL </span>{formatPrice(openTrade.stopLoss ?? 0, decimals)}</div>
          <div style={{ color: 'var(--bull)' }}><span>TP </span>{formatPrice(openTrade.takeProfit ?? 0, decimals)}</div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, marginBottom: 12 }}>
          <span style={{ color: 'var(--text-secondary)' }}>Net Open R (after {openTrade.feeBps} bps fees)</span>
          <strong className="mono" style={{ color: liveR >= 0 ? 'var(--bull)' : 'var(--bear)' }}>
            {liveR >= 0 ? '+' : ''}{liveR.toFixed(2)}R
          </strong>
        </div>

        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
          Click <strong>Next Candle</strong> or <strong>Play</strong> below the chart to see if SL or TP triggers (worst-case SL checked first).
        </p>

        <button type="button" className="btn btn-sm" style={{ width: '100%' }} onClick={onCloseManual}>
          Close Early at Market ({liveR >= 0 ? '+' : ''}{liveR.toFixed(2)}R)
        </button>
      </div>
    );
  }

  return (
    <div className="panel panel-pad">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <h3 className="panel-title">Blind Decision Ticket</h3>
        <span className="mono" style={{ fontSize: 11.5, color: 'var(--accent)' }}>
          Close @ {formatPrice(entry, decimals)}
        </span>
      </div>
      <p className="panel-sub" style={{ marginBottom: 12 }}>
        Decide before revealing the next bar. Passing on choppy bars counts as discipline.
      </p>

      {lastClosedTrade && (
        <div
          className={`feedback-line ${
            lastClosedTrade.outcome === 'win' || lastClosedTrade.outcome === 'pass' ? 'ok' : 'err'
          }`}
          style={{ marginTop: 0, marginBottom: 12, display: 'flex', gap: 7, alignItems: 'center' }}
        >
          {lastClosedTrade.outcome === 'win' || lastClosedTrade.outcome === 'pass' ? (
            <CheckCircle2 size={15} style={{ color: 'var(--bull)', flexShrink: 0 }} />
          ) : (
            <XCircle size={15} style={{ color: 'var(--bear)', flexShrink: 0 }} />
          )}
          <span className="mono" style={{ fontSize: 11.5 }}>
            {lastClosedTrade.outcome === 'pass'
              ? 'Logged: No Trade (Pass)'
              : `${lastClosedTrade.outcome.toUpperCase()} ${lastClosedTrade.rMultiple >= 0 ? '+' : ''}${lastClosedTrade.rMultiple.toFixed(2)}R net`}
          </span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }}>
        <button
          id="ticket-dir-long"
          type="button"
          className="btn btn-sm"
          style={direction === 'long' ? { background: 'var(--bull-soft)', borderColor: 'var(--bull)', color: 'var(--bull)', fontWeight: 700 } : undefined}
          onClick={() => setDirection('long')}
        >
          <TrendingUp size={13} /> Long
        </button>
        <button
          id="ticket-dir-short"
          type="button"
          className="btn btn-sm"
          style={direction === 'short' ? { background: 'var(--bear-soft)', borderColor: 'var(--bear)', color: 'var(--bear)', fontWeight: 700 } : undefined}
          onClick={() => setDirection('short')}
        >
          <TrendingDown size={13} /> Short
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
        <label className="ticket-field">
          <span>Stop-Loss</span>
          <input className="ticket-input mono" type="number" step="any" value={slInput} onChange={(e) => setSlInput(e.target.value)} />
        </label>
        <label className="ticket-field">
          <span>Take-Profit</span>
          <input className="ticket-input mono" type="number" step="any" value={tpInput} onChange={(e) => setTpInput(e.target.value)} />
        </label>
      </div>

      <div style={{ display: 'flex', gap: 5, marginBottom: 10 }}>
        {[1, 2, 3].map((rr) => (
          <button key={rr} type="button" className="preset-chip mono" style={{ flex: 1, textAlign: 'center' }} onClick={() => applyRMultiple(rr)}>
            {rr}R
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
        <label className="ticket-field">
          <span>Risk %</span>
          <input
            className="ticket-input mono"
            type="number"
            min={0.25}
            max={5}
            step={0.25}
            value={riskPct}
            onChange={(e) => setRiskPct(clampNum(Number(e.target.value), 0.25, 5, 1))}
          />
        </label>
        <label className="ticket-field">
          <span>Fees/Slip (bps)</span>
          <input
            className="ticket-input mono"
            type="number"
            min={0}
            max={40}
            step={1}
            value={feeBps}
            onChange={(e) => setFeeBps(clampNum(Number(e.target.value), 0, 40, 6))}
          />
        </label>
      </div>

      <label className="ticket-field" style={{ marginBottom: 10 }}>
        <span>Setup Tag</span>
        <select className="ticket-input" value={setupTag} onChange={(e) => setSetupTag(e.target.value)}>
          {SETUP_TAGS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>

      {isValid && (
        <div className="mono" style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <span>Fee drag: <strong style={{ color: 'var(--bear)' }}>-{feeR.toFixed(2)}R</strong></span>
          <span>Net TP: <strong style={{ color: netTargetR > 0 ? 'var(--bull)' : 'var(--bear)' }}>{netTargetR >= 0 ? '+' : ''}{netTargetR.toFixed(2)}R</strong></span>
        </div>
      )}

      {isPeeking && (
        <div className="feedback-line" style={{ marginTop: 0, marginBottom: 10, borderColor: 'var(--accent)', fontSize: 11.5 }}>
          Viewing an already-revealed bar — step forward to bar #{maxRevealedIndex} to place a new blind decision.
        </div>
      )}

      <input
        className="ticket-input"
        style={{ marginBottom: 10 }}
        placeholder="Why take or pass? (optional)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 8 }}>
        <button
          id="ticket-submit-btn"
          type="button"
          className="btn btn-sm btn-primary"
          disabled={!isValid || isPeeking}
          onClick={submitTrade}
        >
          Execute {direction === 'long' ? 'Long' : 'Short'}
        </button>
        <button
          id="ticket-pass-btn"
          type="button"
          className="btn btn-sm"
          disabled={isPeeking}
          onClick={() => {
            if (isPeeking) return;
            onLogPass(setupTag, note.trim());
            setNote('');
          }}
        >
          <Ban size={13} /> Pass
        </button>
      </div>
    </div>
  );
}
