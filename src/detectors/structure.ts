import type { OHLCV } from '../types/market';
import type { OverlayPrimitive, SmcDetector } from '../types/detector';
import { findSwings } from './swings';

export interface StructureBreak {
  kind: 'BOS' | 'CHoCH';
  direction: 'bull' | 'bear';
  brokenSwingIndex: number;
  brokenSwingTime: number;
  brokenPrice: number;
  breakIndex: number;
  breakTime: number;
  byClose: boolean;
}

export interface StructureAnalysis {
  trend: 'bull' | 'bear' | 'neutral';
  breaks: StructureBreak[];
}

/**
 * Pure mechanical Market Structure analyzer.
 * Uses confirmed fractal swings (with lag = lookback) and checks subsequent candles
 * for breaks of the most recent unbroken Swing High / Swing Low.
 */
export function analyzeMarketStructure(
  candles: OHLCV[],
  lookback: number,
  confirmBy: 'close' | 'wick' = 'close'
): StructureAnalysis {
  const n = Math.max(1, Math.min(5, Math.round(lookback)));
  const swings = findSwings(candles, n, 'simple');
  const breaks: StructureBreak[] = [];

  // Map confirmation bar index -> swings that became confirmed on that exact bar (i + n)
  const confirmedAt = new Map<number, typeof swings>();
  for (const s of swings) {
    const cIdx = s.index + n;
    if (cIdx < candles.length) {
      const list = confirmedAt.get(cIdx) ?? [];
      list.push(s);
      confirmedAt.set(cIdx, list);
    }
  }

  let trend: 'bull' | 'bear' | 'neutral' = 'neutral';
  let activeHigh: { index: number; time: number; price: number } | null = null;
  let activeLow: { index: number; time: number; price: number } | null = null;

  for (let i = 0; i < candles.length; i++) {
    // Register newly confirmed swings (no look-ahead!)
    const news = confirmedAt.get(i);
    if (news) {
      for (const s of news) {
        if (s.kind === 'high') activeHigh = { index: s.index, time: s.time, price: s.price };
        else activeLow = { index: s.index, time: s.time, price: s.price };
      }
    }

    const c = candles[i];
    const upPrice = confirmBy === 'close' ? c.close : c.high;
    const dnPrice = confirmBy === 'close' ? c.close : c.low;

    const checkBull = () => {
      if (activeHigh && upPrice > activeHigh.price) {
        if (trend !== 'neutral') {
          const kind: 'BOS' | 'CHoCH' = trend === 'bear' ? 'CHoCH' : 'BOS';
          breaks.push({
            kind,
            direction: 'bull',
            brokenSwingIndex: activeHigh.index,
            brokenSwingTime: activeHigh.time,
            brokenPrice: activeHigh.price,
            breakIndex: i,
            breakTime: c.time,
            byClose: confirmBy === 'close',
          });
        }
        trend = 'bull';
        activeHigh = null; // level consumed
      }
    };

    const checkBear = () => {
      if (activeLow && dnPrice < activeLow.price) {
        if (trend !== 'neutral') {
          const kind: 'BOS' | 'CHoCH' = trend === 'bull' ? 'CHoCH' : 'BOS';
          breaks.push({
            kind,
            direction: 'bear',
            brokenSwingIndex: activeLow.index,
            brokenSwingTime: activeLow.time,
            brokenPrice: activeLow.price,
            breakIndex: i,
            breakTime: c.time,
            byClose: confirmBy === 'close',
          });
        }
        trend = 'bear';
        activeLow = null; // level consumed
      }
    };

    // On outside bars where both break, evaluate the side opposite the candle close first so the close direction finishes as trend
    if (c.close >= c.open) {
      checkBear();
      checkBull();
    } else {
      checkBull();
      checkBear();
    }
  }

  return { trend, breaks };
}

function breaksToOverlays(breaks: StructureBreak[], filterKind: 'BOS' | 'CHoCH'): OverlayPrimitive[] {
  const out: OverlayPrimitive[] = [];
  for (const b of breaks) {
    if (b.kind !== filterKind) continue;
    const tone = b.kind === 'CHoCH' ? 'warn' : b.direction === 'bull' ? 'bull' : 'bear';
    out.push({
      kind: 'hline',
      id: `${b.kind.toLowerCase()}-line-${b.brokenSwingTime}-${b.breakTime}`,
      fromTime: b.brokenSwingTime,
      toTime: b.breakTime,
      price: b.brokenPrice,
      label: '',
      dashed: b.kind === 'CHoCH',
      tone,
    });
    out.push({
      kind: 'marker',
      id: `${b.kind.toLowerCase()}-mk-${b.breakTime}`,
      time: b.breakTime,
      price: b.brokenPrice,
      position: b.direction === 'bull' ? 'below' : 'above',
      label: b.kind,
      tone,
    });
  }
  return out;
}

const STRUCTURE_PARAMS = [
  {
    key: 'lookback',
    label: 'Swing Lookback (each side)',
    type: 'number' as const,
    min: 1,
    max: 4,
    step: 1,
    unit: ' bars',
    default: 2,
  },
  {
    key: 'confirmBy',
    label: 'Break Confirmation Rule',
    type: 'select' as const,
    options: [
      { value: 'close', label: 'Body Close (Stricter)' },
      { value: 'wick', label: 'Wick Break (Aggressive)' },
    ],
    default: 'close',
  },
];

export const bosDetector: SmcDetector = {
  id: 'ch05-bos',
  chapter: 5,
  label: 'Break of Structure (BOS)',
  shortHint: 'Simplified fractal-swing break rule marking same-trend continuations (no strong/weak filter).',
  available: true,
  paramSchema: STRUCTURE_PARAMS,
  defaultParams: {
    lookback: 2,
    confirmBy: 'close',
  },
  detect(candles, params) {
    const lb = Number(params.lookback ?? 2);
    const rule = String(params.confirmBy ?? 'close') === 'wick' ? 'wick' : 'close';
    const { breaks } = analyzeMarketStructure(candles, lb, rule);
    return breaksToOverlays(breaks, 'BOS');
  },
};

export const chochDetector: SmcDetector = {
  id: 'ch06-choch',
  chapter: 6,
  label: 'Change of Character (CHoCH)',
  shortHint: 'Simplified fractal-swing counter-trend break warning that control may be flipping.',
  available: true,
  paramSchema: STRUCTURE_PARAMS,
  defaultParams: {
    lookback: 2,
    confirmBy: 'close',
  },
  detect(candles, params) {
    const lb = Number(params.lookback ?? 2);
    const rule = String(params.confirmBy ?? 'close') === 'wick' ? 'wick' : 'close';
    const { breaks } = analyzeMarketStructure(candles, lb, rule);
    return breaksToOverlays(breaks, 'CHoCH');
  },
};
