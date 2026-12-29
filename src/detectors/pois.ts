import type { OHLCV } from '../types/market';
import type { OverlayPrimitive, SmcDetector } from '../types/detector';

export interface DisplacementEvent {
  index: number;
  time: number;
  direction: 'bull' | 'bear';
  bodyPct: number;
  rangeRatio: number;
  price: number;
}

export interface FvgZone {
  id: string;
  direction: 'bull' | 'bear'; // BISI (bull) / SIBI (bear)
  createdIndex: number;
  fromTime: number;
  toTime: number;
  top: number;
  bottom: number;
  midpoint: number;
  status: 'open' | 'mitigated' | 'failed';
  failedAtTime?: number;
}

export interface OrderBlockZone {
  id: string;
  direction: 'bull' | 'bear';
  createdIndex: number;
  fromTime: number;
  toTime: number;
  top: number;
  bottom: number;
  status: 'fresh' | 'mitigated' | 'failed';
  hasFvg: boolean;
}

function averageRange(candles: OHLCV[], endIndex: number, lookback = 14): number {
  const start = Math.max(0, endIndex - lookback);
  let sum = 0;
  let count = 0;
  for (let i = start; i < endIndex; i++) {
    sum += candles[i].high - candles[i].low;
    count++;
  }
  return count > 0 ? sum / count : 0;
}

/**
 * Pure Displacement detector (Ch. 13):
 * Flags large-bodied candles covering >= minRangeRatio * average prior range.
 */
export function findDisplacements(
  candles: OHLCV[],
  minBodyPct = 65,
  minRangeRatio = 1.5
): DisplacementEvent[] {
  const out: DisplacementEvent[] = [];
  for (let i = 10; i < candles.length; i++) {
    const c = candles[i];
    const range = Math.max(c.high - c.low, 1e-9);
    const body = Math.abs(c.close - c.open);
    const bodyPct = (body / range) * 100;
    const avg = averageRange(candles, i, 14);
    const rangeRatio = avg > 1e-9 ? range / avg : 1;
    if (bodyPct >= minBodyPct && rangeRatio >= minRangeRatio) {
      const bull = c.close >= c.open;
      out.push({
        index: i,
        time: c.time,
        direction: bull ? 'bull' : 'bear',
        bodyPct: Math.round(bodyPct),
        rangeRatio: Math.round(rangeRatio * 10) / 10,
        price: bull ? c.low : c.high,
      });
    }
  }
  return out;
}

/**
 * Pure 3-candle Fair Value Gap (BISI / SIBI) detector (Ch. 14).
 * Tracks honest status: open, mitigated (touched 50% CE), or failed (closed completely through opposite edge).
 */
export function findFVGs(candles: OHLCV[], minGapPct = 0.05): FvgZone[] {
  const out: FvgZone[] = [];
  if (candles.length < 3) return out;
  const lastTime = candles[candles.length - 1].time;

  for (let i = 2; i < candles.length; i++) {
    const c1 = candles[i - 2];
    const c2 = candles[i - 1];
    const c3 = candles[i];
    const refPrice = Math.max(c2.close, 1e-9);

    let direction: 'bull' | 'bear' | null = null;
    let top = 0;
    let bottom = 0;

    if (c3.low > c1.high && ((c3.low - c1.high) / refPrice) * 100 >= minGapPct) {
      direction = 'bull';
      bottom = c1.high;
      top = c3.low;
    } else if (c3.high < c1.low && ((c1.low - c3.high) / refPrice) * 100 >= minGapPct) {
      direction = 'bear';
      bottom = c3.high;
      top = c1.low;
    }

    if (!direction) continue;
    const mid = (top + bottom) / 2;
    let status: FvgZone['status'] = 'open';
    let endTime = lastTime;
    let failedAtTime: number | undefined;

    for (let j = i + 1; j < candles.length; j++) {
      const f = candles[j];
      if (direction === 'bull') {
        if (f.close < bottom) {
          status = 'failed';
          endTime = f.time;
          failedAtTime = f.time;
          break;
        }
        if (f.low <= mid) status = 'mitigated';
      } else {
        if (f.close > top) {
          status = 'failed';
          endTime = f.time;
          failedAtTime = f.time;
          break;
        }
        if (f.high >= mid) status = 'mitigated';
      }
    }

    out.push({
      id: `fvg-${direction}-${c2.time}`,
      direction,
      createdIndex: i,
      fromTime: c1.time,
      toTime: endTime,
      top,
      bottom,
      midpoint: mid,
      status,
      failedAtTime,
    });
  }

  return out;
}

/**
 * Pure strict Order Block detector (Ch. 15):
 * Last opposing candle directly before a displacement leg, tracking honestly which OBs fail.
 */
export function findOrderBlocks(candles: OHLCV[], minRangeRatio = 1.45): OrderBlockZone[] {
  const out: OrderBlockZone[] = [];
  if (candles.length < 15) return out;
  const lastTime = candles[candles.length - 1].time;
  const disps = findDisplacements(candles, 62, minRangeRatio);
  const fvgKeys = new Set(findFVGs(candles, 0.03).map((g) => `${g.direction}:${g.createdIndex}`));

  for (const d of disps) {
    // Look up to 3 bars before displacement for the last opposing candle
    let obIdx = -1;
    for (let k = d.index - 1; k >= Math.max(0, d.index - 3); k--) {
      const cand = candles[k];
      const isBear = cand.close < cand.open;
      const isBull = cand.close > cand.open;
      if (d.direction === 'bull' && isBear) {
        obIdx = k;
        break;
      }
      if (d.direction === 'bear' && isBull) {
        obIdx = k;
        break;
      }
    }
    if (obIdx < 0) continue;
    if (out.some((x) => x.createdIndex === obIdx)) continue;

    const obBar = candles[obIdx];
    const top = obBar.high;
    const bottom = obBar.low;
    let status: OrderBlockZone['status'] = 'fresh';
    let endTime = lastTime;

    for (let j = d.index + 1; j < candles.length; j++) {
      const f = candles[j];
      if (d.direction === 'bull') {
        if (f.close < bottom) {
          status = 'failed';
          endTime = f.time;
          break;
        }
        if (f.low <= top) status = 'mitigated';
      } else {
        if (f.close > top) {
          status = 'failed';
          endTime = f.time;
          break;
        }
        if (f.high >= bottom) status = 'mitigated';
      }
    }

    out.push({
      id: `ob-${d.direction}-${obBar.time}`,
      direction: d.direction,
      createdIndex: obIdx,
      fromTime: obBar.time,
      toTime: endTime,
      top,
      bottom,
      status,
      hasFvg: fvgKeys.has(`${d.direction}:${d.index + 1}`),
    });
  }

  return out;
}

export const displacementDetector: SmcDetector = {
  id: 'ch13-displacement',
  chapter: 13,
  label: 'Displacement Candles',
  shortHint: 'Flags full-bodied impulsive bars showing sudden momentum conviction.',
  available: true,
  paramSchema: [
    { key: 'minBodyPct', label: 'Min Body %', type: 'number', min: 50, max: 85, step: 5, unit: '%', default: 65 },
    { key: 'minRangeRatio', label: 'Size vs. Avg Range', type: 'number', min: 1.2, max: 2.5, step: 0.1, unit: 'x', default: 1.5 },
  ],
  defaultParams: { minBodyPct: 65, minRangeRatio: 1.5 },
  detect(candles, params): OverlayPrimitive[] {
    const bodyPct = Number(params.minBodyPct ?? 65);
    const ratio = Number(params.minRangeRatio ?? 1.5);
    return findDisplacements(candles, bodyPct, ratio)
      .slice(-24)
      .map((d) => ({
        kind: 'marker',
        id: `disp-${d.time}`,
        time: d.time,
        price: d.price,
        position: d.direction === 'bull' ? 'below' : 'above',
        label: 'DISP',
        tone: d.direction === 'bull' ? 'bull' : 'bear',
      }));
  },
};

export const fvgDetector: SmcDetector = {
  id: 'ch14-fvg',
  chapter: 14,
  label: 'Fair Value Gaps (FVG)',
  shortHint: '3-candle imbalances w/ 50% CE midpoint — keeps failed gaps visible by default.',
  available: true,
  paramSchema: [
    { key: 'minGapPct', label: 'Min Gap Size', type: 'number', min: 0.02, max: 0.4, step: 0.02, unit: '%', default: 0.06 },
    { key: 'showFailed', label: 'Show failed FVGs (honest mode)', type: 'boolean', default: true },
  ],
  defaultParams: { minGapPct: 0.06, showFailed: true },
  detect(candles, params): OverlayPrimitive[] {
    const minGap = Number(params.minGapPct ?? 0.06);
    const showFailed = Boolean(params.showFailed ?? true);
    const all = findFVGs(candles, minGap);
    const filtered = showFailed ? all : all.filter((g) => g.status !== 'failed');
    return filtered.slice(-14).map((g) => ({
      kind: 'zone',
      id: g.id,
      fromTime: g.fromTime,
      toTime: g.toTime,
      top: g.top,
      bottom: g.bottom,
      midpoint: true,
      label: g.status === 'failed' ? 'xFVG' : g.direction === 'bull' ? 'BISI' : 'SIBI',
      tone: g.status === 'failed' ? 'warn' : g.direction === 'bull' ? 'bull' : 'bear',
    }));
  },
};

export const orderBlockDetector: SmcDetector = {
  id: 'ch15-ob',
  chapter: 15,
  label: 'Order Blocks (OB)',
  shortHint: 'Raw opposing bar before displacement (no BOS filter) — shows broken xOB zones honestly.',
  available: true,
  paramSchema: [
    { key: 'minRangeRatio', label: 'Displacement Strength', type: 'number', min: 1.2, max: 2.4, step: 0.1, unit: 'x', default: 1.5 },
    { key: 'requireFvg', label: 'Require FVG confluence', type: 'boolean', default: false },
    { key: 'showFailed', label: 'Show failed OBs (honest mode)', type: 'boolean', default: true },
  ],
  defaultParams: { minRangeRatio: 1.5, requireFvg: false, showFailed: true },
  detect(candles, params): OverlayPrimitive[] {
    const ratio = Number(params.minRangeRatio ?? 1.5);
    const reqFvg = Boolean(params.requireFvg ?? false);
    const showFailed = Boolean(params.showFailed ?? true);
    let list = findOrderBlocks(candles, ratio);
    if (reqFvg) list = list.filter((x) => x.hasFvg);
    if (!showFailed) list = list.filter((x) => x.status !== 'failed');
    return list.slice(-12).map((o) => ({
      kind: 'zone',
      id: o.id,
      fromTime: o.fromTime,
      toTime: o.toTime,
      top: o.top,
      bottom: o.bottom,
      label: o.status === 'failed' ? 'xOB' : o.direction === 'bull' ? '+OB' : '-OB',
      tone: o.status === 'failed' ? 'warn' : o.direction === 'bull' ? 'bull' : 'bear',
    }));
  },
};
