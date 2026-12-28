import type { OHLCV } from '../types/market';
import type { OverlayPrimitive, SmcDetector } from '../types/detector';
import { findSwings } from './swings';

export interface EqualLevel {
  kind: 'EQH' | 'EQL';
  firstTime: number;
  secondTime: number;
  price: number;
}

export interface SweepEvent {
  side: 'BSL' | 'SSL';
  swingTime: number;
  swingPrice: number;
  sweepTime: number;
  sweepPrice: number;
}

/**
 * Finds Equal Highs (EQH) and Equal Lows (EQL) across confirmed fractal swings
 * within a configurable percentage tolerance.
 */
export function findEqualLevels(candles: OHLCV[], lookback: number, tolerancePct: number): EqualLevel[] {
  const swings = findSwings(candles, lookback, 'simple');
  const highs = swings.filter((s) => s.kind === 'high');
  const lows = swings.filter((s) => s.kind === 'low');
  const out: EqualLevel[] = [];
  const tol = Math.max(0.05, tolerancePct) / 100;

  const scan = (list: typeof swings, kind: 'EQH' | 'EQL') => {
    const used = new Set<number>();
    for (let i = 0; i < list.length; i++) {
      if (used.has(i)) continue;
      for (let j = i + 1; j < list.length && j <= i + 6; j++) {
        if (used.has(j)) continue;
        const a = list[i];
        const b = list[j];
        const gap = Math.abs(b.price - a.price) / Math.max(a.price, 1e-9);
        if (gap <= tol && b.index - a.index >= 3) {
          out.push({
            kind,
            firstTime: a.time,
            secondTime: b.time,
            price: kind === 'EQH' ? Math.max(a.price, b.price) : Math.min(a.price, b.price),
          });
          used.add(i);
          used.add(j);
          break;
        }
      }
    }
  };

  scan(highs, 'EQH');
  scan(lows, 'EQL');
  return out.sort((a, b) => a.secondTime - b.secondTime);
}

/**
 * Detects Liquidity Sweeps with zero look-ahead bias:
 * - BSL Sweep: candle High pokes above an active confirmed Swing High, yet Close finishes back BELOW it.
 * - SSL Sweep: candle Low pokes below an active confirmed Swing Low, yet Close finishes back ABOVE it.
 */
export function findLiquiditySweeps(candles: OHLCV[], lookback: number, minWickPct: number): SweepEvent[] {
  const n = Math.max(1, Math.min(5, Math.round(lookback)));
  const swings = findSwings(candles, n, 'simple');
  const confirmedAt = new Map<number, typeof swings>();
  for (const s of swings) {
    const idx = s.index + n;
    if (idx < candles.length) {
      const list = confirmedAt.get(idx) ?? [];
      list.push(s);
      confirmedAt.set(idx, list);
    }
  }

  let activeHighs: { time: number; price: number }[] = [];
  let activeLows: { time: number; price: number }[] = [];
  const sweeps: SweepEvent[] = [];

  for (let i = 0; i < candles.length; i++) {
    const news = confirmedAt.get(i);
    if (news) {
      for (const s of news) {
        if (s.kind === 'high') {
          activeHighs.push({ time: s.time, price: s.price });
          if (activeHighs.length > 5) activeHighs.shift();
        } else {
          activeLows.push({ time: s.time, price: s.price });
          if (activeLows.length > 5) activeLows.shift();
        }
      }
    }

    const c = candles[i];
    const range = Math.max(c.high - c.low, 1e-9);
    const upperWickPct = ((c.high - Math.max(c.open, c.close)) / range) * 100;
    const lowerWickPct = ((Math.min(c.open, c.close) - c.low) / range) * 100;

    // Check BSL sweeps & invalidate broken highs
    const nextHighs: typeof activeHighs = [];
    let sweptHigh = false;
    for (const h of activeHighs) {
      if (c.close > h.price) continue; // full body break, not a sweep
      if (!sweptHigh && c.high > h.price && c.close < h.price && upperWickPct >= minWickPct) {
        sweeps.push({
          side: 'BSL',
          swingTime: h.time,
          swingPrice: h.price,
          sweepTime: c.time,
          sweepPrice: c.high,
        });
        sweptHigh = true;
        continue; // consumed
      }
      nextHighs.push(h);
    }
    activeHighs = nextHighs;

    // Check SSL sweeps & invalidate broken lows
    const nextLows: typeof activeLows = [];
    let sweptLow = false;
    for (const l of activeLows) {
      if (c.close < l.price) continue; // full body break, not a sweep
      if (!sweptLow && c.low < l.price && c.close > l.price && lowerWickPct >= minWickPct) {
        sweeps.push({
          side: 'SSL',
          swingTime: l.time,
          swingPrice: l.price,
          sweepTime: c.time,
          sweepPrice: c.low,
        });
        sweptLow = true;
        continue; // consumed
      }
      nextLows.push(l);
    }
    activeLows = nextLows;
  }

  return sweeps;
}

export const eqhlDetector: SmcDetector = {
  id: 'ch10-eqhl',
  chapter: 10,
  label: 'Equal Highs / Lows (EQH/EQL)',
  shortHint: 'Connects twin highs/lows where clustered BSL & SSL stop-losses tend to build.',
  available: true,
  paramSchema: [
    {
      key: 'lookback',
      label: 'Swing Lookback (each side)',
      type: 'number',
      min: 1,
      max: 4,
      step: 1,
      unit: ' bars',
      default: 2,
    },
    {
      key: 'tolerancePct',
      label: 'Match Tolerance',
      type: 'number',
      min: 0.1,
      max: 0.6,
      step: 0.05,
      unit: '%',
      default: 0.25,
    },
  ],
  defaultParams: {
    lookback: 2,
    tolerancePct: 0.25,
  },
  detect(candles, params): OverlayPrimitive[] {
    const lb = Number(params.lookback ?? 2);
    const tol = Number(params.tolerancePct ?? 0.25);
    const levels = findEqualLevels(candles, lb, tol);
    const out: OverlayPrimitive[] = [];

    for (const lv of levels) {
      out.push({
        kind: 'hline',
        id: `eq-ln-${lv.kind}-${lv.firstTime}-${lv.secondTime}`,
        fromTime: lv.firstTime,
        toTime: lv.secondTime,
        price: lv.price,
        label: lv.kind,
        dashed: true,
        tone: 'warn',
      });
      out.push({
        kind: 'marker',
        id: `eq-mk-${lv.kind}-${lv.secondTime}`,
        time: lv.secondTime,
        price: lv.price,
        position: lv.kind === 'EQH' ? 'above' : 'below',
        label: lv.kind,
        tone: 'warn',
      });
    }
    return out;
  },
};

export const sweepsDetector: SmcDetector = {
  id: 'ch12-sweeps',
  chapter: 12,
  label: 'Liquidity Sweeps (BSL/SSL)',
  shortHint: 'Flags wicks that poked beyond a swing high/low and closed back inside.',
  available: true,
  paramSchema: [
    {
      key: 'lookback',
      label: 'Swing Lookback (each side)',
      type: 'number',
      min: 1,
      max: 4,
      step: 1,
      unit: ' bars',
      default: 2,
    },
    {
      key: 'minWickPct',
      label: 'Min Rejection Wick',
      type: 'number',
      min: 20,
      max: 60,
      step: 5,
      unit: '%',
      default: 35,
    },
  ],
  defaultParams: {
    lookback: 2,
    minWickPct: 35,
  },
  detect(candles, params): OverlayPrimitive[] {
    const lb = Number(params.lookback ?? 2);
    const minWick = Number(params.minWickPct ?? 35);
    const sweeps = findLiquiditySweeps(candles, lb, minWick);
    const out: OverlayPrimitive[] = [];

    for (const sw of sweeps) {
      const tone = sw.side === 'BSL' ? 'bear' : 'bull';
      out.push({
        kind: 'hline',
        id: `swp-ln-${sw.side}-${sw.swingTime}-${sw.sweepTime}`,
        fromTime: sw.swingTime,
        toTime: sw.sweepTime,
        price: sw.swingPrice,
        label: `${sw.side} Swp`,
        dashed: true,
        tone,
      });
      out.push({
        kind: 'marker',
        id: `swp-mk-${sw.side}-${sw.sweepTime}`,
        time: sw.sweepTime,
        price: sw.sweepPrice,
        position: sw.side === 'BSL' ? 'above' : 'below',
        label: `${sw.side} Swp`,
        tone,
      });
    }
    return out;
  },
};
