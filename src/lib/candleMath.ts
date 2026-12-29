import type { OHLCV } from '../types/market';

export interface CandleAnatomy {
  open: number;
  high: number;
  low: number;
  close: number;
  bullish: boolean;
  range: number;
  body: number;
  upperWick: number;
  lowerWick: number;
  bodyPct: number;
  upperWickPct: number;
  lowerWickPct: number;
  closePosPct: number; // 0 = closed at Low, 100 = closed at High
  archetype: string;
  story: string;
  tone: 'bull' | 'bear' | 'warn';
}

export function analyzeCandle(candle: OHLCV): CandleAnatomy {
  const { open, high, low, close } = candle;
  const rawRange = high - low;
  if (rawRange < 1e-9) {
    return {
      open,
      high,
      low,
      close,
      bullish: false,
      range: 0,
      body: 0,
      upperWick: 0,
      lowerWick: 0,
      bodyPct: 0,
      upperWickPct: 0,
      lowerWickPct: 0,
      closePosPct: 50,
      archetype: 'Flat / Zero-Range Bar',
      story: 'Open, High, Low, and Close are identical — no price range traded and zero directional conviction.',
      tone: 'warn',
    };
  }
  const range = rawRange;
  const body = Math.abs(close - open);
  const bodyTop = Math.max(open, close);
  const bodyBot = Math.min(open, close);
  const upperWick = Math.max(0, high - bodyTop);
  const lowerWick = Math.max(0, bodyBot - low);
  const bullish = close >= open;

  const bodyPct = Math.round((body / range) * 100);
  const upperWickPct = Math.round((upperWick / range) * 100);
  const lowerWickPct = Math.max(0, 100 - bodyPct - upperWickPct);
  const closePosPct = Math.round(((close - low) / range) * 100);

  let archetype = 'Balanced Rotation';
  let story = 'Both buyers and sellers traded back and forth without a decisive close.';
  let tone: 'bull' | 'bear' | 'warn' = bullish ? 'bull' : 'bear';

  if (bodyPct <= 14) {
    if (upperWickPct >= 55 && lowerWickPct <= 25) {
      archetype = 'Upper Rejection (Gravestone)';
      story = 'Buyers pushed aggressively higher, then sellers rejected the move and forced price back near the low.';
      tone = 'bear';
    } else if (lowerWickPct >= 55 && upperWickPct <= 25) {
      archetype = 'Lower Rejection (Dragonfly)';
      story = 'Sellers drove price sharply down, but buyers absorbed all selling and closed right back near the high.';
      tone = 'bull';
    } else {
      archetype = 'Indecision Doji';
      story = 'Price explored both sides but closed near its open — equilibrium and pause before the next move.';
      tone = 'warn';
    }
  } else if (upperWickPct >= 55 && lowerWickPct <= 20) {
    archetype = bullish ? 'Weak Breakout / Upper Sweep' : 'Seller Rejection Pin Bar';
    story =
      'A long upper wick shows strong selling pressure above the body — buyers could not hold higher prices into the close.';
    tone = 'bear';
  } else if (lowerWickPct >= 55 && upperWickPct <= 20) {
    archetype = bullish ? 'Buyer Absorption Pin Bar' : 'Failed Breakdown / Lower Sweep';
    story =
      'A long lower wick shows buyers stepped in strongly below the body and refused to let price stay low.';
    tone = 'bull';
  } else if (bodyPct >= 75) {
    archetype = bullish ? 'Bullish Expansion (Displacement)' : 'Bearish Expansion (Displacement)';
    story = bullish
      ? 'Full-bodied close near the high — decisive buyer control with minimal pullback during the period.'
      : 'Full-bodied close near the low — decisive seller control with minimal relief rally during the period.';
    tone = bullish ? 'bull' : 'bear';
  } else if (bodyPct >= 45) {
    archetype = bullish ? 'Bullish Control Candle' : 'Bearish Control Candle';
    story = bullish
      ? 'Buyers held most of the range into the close, leaving modest wicks on the edges.'
      : 'Sellers held most of the range into the close, leaving modest wicks on the edges.';
    tone = bullish ? 'bull' : 'bear';
  } else {
    archetype = 'Two-Sided Auction (Spinning Top)';
    story = 'Long wicks on both ends signal volatility and disagreement — wait for follow-through before acting.';
    tone = 'warn';
  }

  return {
    open,
    high,
    low,
    close,
    bullish,
    range,
    body,
    upperWick,
    lowerWick,
    bodyPct,
    upperWickPct,
    lowerWickPct,
    closePosPct,
    archetype,
    story,
    tone,
  };
}

export function mergeCandles(group: OHLCV[]): OHLCV {
  const first = group[0];
  const last = group[group.length - 1];
  let high = first.high;
  let low = first.low;
  let volume = 0;

  for (const c of group) {
    if (c.high > high) high = c.high;
    if (c.low < low) low = c.low;
    volume += c.volume ?? 0;
  }

  return {
    time: first.time,
    open: first.open,
    high,
    low,
    close: last.close,
    volume: Math.round(volume * 100) / 100,
  };
}

export function aggregateBySeconds(candles: OHLCV[], bucketSec: number): OHLCV[] {
  if (candles.length === 0) return [];
  const buckets = new Map<number, OHLCV[]>();

  for (const c of candles) {
    const key = Math.floor(c.time / bucketSec) * bucketSec;
    const list = buckets.get(key);
    if (list) list.push(c);
    else buckets.set(key, [c]);
  }

  return Array.from(buckets.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([key, group]) => ({ ...mergeCandles(group), time: key }));
}

export function formatPrice(price: number, decimals: number): string {
  if (!Number.isFinite(price)) return '—';
  return price.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function clampCandle(next: {
  open: number;
  high: number;
  low: number;
  close: number;
}, changed: 'open' | 'high' | 'low' | 'close'): OHLCV {
  const o = next.open;
  const c = next.close;
  let h = next.high;
  let l = next.low;

  const bodyMax = Math.max(o, c);
  const bodyMin = Math.min(o, c);

  if (changed === 'open' || changed === 'close') {
    h = Math.max(h, bodyMax);
    l = Math.min(l, bodyMin);
  } else if (changed === 'high') {
    h = Math.max(h, bodyMax);
  } else if (changed === 'low') {
    l = Math.min(l, bodyMin);
  }

  if (h <= l) {
    h = l + 0.5;
  }

  return { time: 0, open: o, high: h, low: l, close: c };
}
