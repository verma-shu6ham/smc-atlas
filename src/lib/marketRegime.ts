import type { OHLCV } from '../types/market';

export type MarketRegimeLabel = 'Clean Trend' | 'Choppy Range' | 'High-Vol Whip' | 'Balanced Swing';

export interface RegimeInfo {
  label: MarketRegimeLabel;
  tone: 'bull' | 'bear' | 'warn' | 'info';
  efficiencyRatio: number; // 0 (pure chop) -> 1 (straight trend)
  atrPct: number; // avg bar range as % of close
  summary: string;
}

/**
 * Classifies a candle window objectively using Kaufman Efficiency Ratio (ER)
 * and average true-range % so learners practice honestly across ugly & clean regimes.
 */
export function classifyRegime(candles: OHLCV[]): RegimeInfo {
  if (candles.length < 15) {
    return {
      label: 'Balanced Swing',
      tone: 'info',
      efficiencyRatio: 0.3,
      atrPct: 0,
      summary: 'Small sample window — load more bars for a reliable regime read.',
    };
  }

  const windowBars = candles.slice(-Math.min(candles.length, 80));
  const netMove = Math.abs(windowBars[windowBars.length - 1].close - windowBars[0].close);
  let totalPath = 0;
  let rangePctSum = 0;
  let maxRangeRatio = 0;

  for (let i = 1; i < windowBars.length; i++) {
    const prev = windowBars[i - 1];
    const cur = windowBars[i];
    totalPath += Math.abs(cur.close - prev.close);
    const tr = Math.max(cur.high - cur.low, Math.abs(cur.high - prev.close), Math.abs(cur.low - prev.close));
    rangePctSum += cur.close > 0 ? tr / cur.close : 0;
  }

  const avgTrPct = (rangePctSum / Math.max(1, windowBars.length - 1)) * 100;

  for (let i = 1; i < windowBars.length; i++) {
    const prev = windowBars[i - 1];
    const cur = windowBars[i];
    const tr = Math.max(cur.high - cur.low, Math.abs(cur.high - prev.close), Math.abs(cur.low - prev.close));
    const barPct = cur.close > 0 ? (tr / cur.close) * 100 : 0;
    if (avgTrPct > 0) {
      maxRangeRatio = Math.max(maxRangeRatio, barPct / avgTrPct);
    }
  }

  const er = totalPath > 1e-9 ? netMove / totalPath : 0;
  const erRounded = Math.round(er * 100) / 100;
  const atrRounded = Math.round(avgTrPct * 100) / 100;

  if (maxRangeRatio >= 3.2 && er < 0.28) {
    return {
      label: 'High-Vol Whip',
      tone: 'bear',
      efficiencyRatio: erRounded,
      atrPct: atrRounded,
      summary: 'News-like spike candles with weak directional follow-through — expect wider stops and more stop-outs.',
    };
  }
  if (er >= 0.34) {
    return {
      label: 'Clean Trend',
      tone: 'bull',
      efficiencyRatio: erRounded,
      atrPct: atrRounded,
      summary: 'Efficient directional leg — with-trend sweeps & continuations behave cleanly here.',
    };
  }
  if (er <= 0.16) {
    return {
      label: 'Choppy Range',
      tone: 'warn',
      efficiencyRatio: erRounded,
      atrPct: atrRounded,
      summary: 'Heavy overlapping candles & false breaks — passing ("No Trade") is often the highest-EV move.',
    };
  }
  return {
    label: 'Balanced Swing',
    tone: 'info',
    efficiencyRatio: erRounded,
    atrPct: atrRounded,
    summary: 'Two-sided rotations with clear swings — wait for extremes rather than entering mid-range.',
  };
}

/**
 * Finds a Replay end-index inside a loaded dataset that matches the requested regime,
 * enabling deliberate practice on ugly Chop / Whip windows instead of cherry-picked recent bars.
 */
export function findRegimeWindowStart(
  candles: OHLCV[],
  target: MarketRegimeLabel | 'random',
  minHistory = 60,
  forwardBuffer = 40
): number {
  const maxEnd = candles.length - forwardBuffer;
  const minEnd = Math.min(candles.length, minHistory + 20);
  if (maxEnd <= minEnd) return Math.max(25, candles.length - Math.min(40, Math.floor(candles.length / 3)));

  if (target === 'random') {
    return minEnd + Math.floor(Math.random() * Math.max(1, maxEnd - minEnd));
  }

  const candidates: number[] = [];
  const scored: { end: number; er: number; atr: number }[] = [];
  const step = Math.max(10, Math.floor((maxEnd - minEnd) / 24));
  for (let end = minEnd; end <= maxEnd; end += step) {
    const slice = candles.slice(Math.max(0, end - 80), end);
    const info = classifyRegime(slice);
    scored.push({ end, er: info.efficiencyRatio, atr: info.atrPct });
    if (info.label === target) {
      candidates.push(end);
    }
  }

  if (candidates.length > 0) {
    return candidates[Math.floor(Math.random() * candidates.length)];
  }
  if (scored.length === 0) return Math.max(minEnd, maxEnd - Math.floor((maxEnd - minEnd) / 2));
  if (target === 'Clean Trend') {
    scored.sort((a, b) => b.er - a.er);
  } else if (target === 'Choppy Range') {
    scored.sort((a, b) => a.er - b.er);
  } else {
    scored.sort((a, b) => b.atr - a.atr);
  }
  return scored[0].end;
}
