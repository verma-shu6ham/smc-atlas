import type { OHLCV, Timeframe } from '../types/market';

export interface HtfMapping {
  htf: Timeframe;
  htfLabel: string;
  seconds: number;
}

export function getHtfMapping(tf: Timeframe): HtfMapping | null {
  switch (tf) {
    case '1m':
      return { htf: '15m', htfLabel: '15M', seconds: 900 };
    case '5m':
      return { htf: '1h', htfLabel: '1H', seconds: 3600 };
    case '15m':
      return { htf: '1h', htfLabel: '1H', seconds: 3600 };
    case '1h':
      return { htf: '4h', htfLabel: '4H', seconds: 14400 };
    case '4h':
      return { htf: '1d', htfLabel: '1D', seconds: 86400 };
    default:
      return null;
  }
}

/**
 * Aggregates ONLY the already-visible LTF candles into HTF candles.
 * Crucially, the rightmost HTF bar uses ONLY bars printed so far —
 * so Replay Mode NEVER leaks a completed future HTF close!
 */
export function buildSyncedHtfCandles(
  visibleLtf: OHLCV[],
  htfSeconds: number
): { candles: OHLCV[]; openBarStartSec: number | null } {
  if (visibleLtf.length === 0) return { candles: [], openBarStartSec: null };

  const buckets = new Map<number, OHLCV>();
  let lastBucketStart = 0;

  for (const bar of visibleLtf) {
    const start = Math.floor(bar.time / htfSeconds) * htfSeconds;
    lastBucketStart = start;
    const existing = buckets.get(start);
    if (!existing) {
      buckets.set(start, {
        time: start,
        open: bar.open,
        high: bar.high,
        low: bar.low,
        close: bar.close,
        volume: bar.volume ?? 0,
      });
    } else {
      existing.high = Math.max(existing.high, bar.high);
      existing.low = Math.min(existing.low, bar.low);
      existing.close = bar.close; // live running close — zero future leak
      existing.volume = (existing.volume ?? 0) + (bar.volume ?? 0);
    }
  }

  const candles = Array.from(buckets.values()).sort((a, b) => a.time - b.time);
  return { candles, openBarStartSec: lastBucketStart };
}

/**
 * Quick objective HTF bias summary from synced HTF bars (last 6–12 closed/live bars).
 */
export function readQuickHtfBias(htfBars: OHLCV[]): { bias: 'Bullish' | 'Bearish' | 'Range'; tone: 'bull' | 'bear' | 'warn' } {
  if (htfBars.length < 4) return { bias: 'Range', tone: 'warn' };
  const sample = htfBars.slice(-Math.min(htfBars.length, 10));
  const first = sample[0].open;
  const last = sample[sample.length - 1].close;
  const high = Math.max(...sample.map((b) => b.high));
  const low = Math.min(...sample.map((b) => b.low));
  const range = Math.max(high - low, 1e-9);
  const net = last - first;

  if (net / range >= 0.35) return { bias: 'Bullish', tone: 'bull' };
  if (net / range <= -0.35) return { bias: 'Bearish', tone: 'bear' };
  return { bias: 'Range', tone: 'warn' };
}
