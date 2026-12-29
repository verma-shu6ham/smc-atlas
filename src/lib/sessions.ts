import type { OHLCV, Timeframe } from '../types/market';

export type SessionMode = 'off' | 'global' | 'nse';
export type DisplayTZ = 'IST' | 'UTC';

export interface SessionBand {
  id: string;
  label: string;
  fromTime: number;
  toTime: number;
  kind: 'asia' | 'london' | 'ny' | 'nse';
}

const IST_OFFSET_SEC = 19_800; // +05:30

function minutesUtc(unixSec: number): { mins: number; dayKey: string; weekday: number } {
  const d = new Date(unixSec * 1000);
  const mins = d.getUTCHours() * 60 + d.getUTCMinutes();
  const dayKey = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
  return { mins, dayKey, weekday: d.getUTCDay() };
}

function classifyMinute(unixSec: number, mode: SessionMode): { kind: SessionBand['kind']; label: string } | null {
  if (mode === 'off') return null;
  const { mins, weekday } = minutesUtc(unixSec);

  if (mode === 'nse') {
    // NSE cash market: 09:15–15:30 IST = 03:45–10:00 UTC (Mon–Fri)
    if (weekday >= 1 && weekday <= 5 && mins >= 225 && mins < 600) {
      return { kind: 'nse', label: 'NSE' };
    }
    return null;
  }

  // Global SMC Killzones / Sessions (winter-aligned UTC; shift −1 hr in IST during US/UK DST)
  // Asia: 00:00–07:00 UTC (05:30–12:30 IST)
  if (mins >= 0 && mins < 420) return { kind: 'asia', label: 'ASIA' };
  // London Killzone: 07:00–10:00 UTC (12:30–15:30 IST winter; 11:30–14:30 IST BST)
  if (mins >= 420 && mins < 600) return { kind: 'london', label: 'LDN' };
  // New York Killzone: 12:00–16:00 UTC (17:30–21:30 IST EST; 16:30–20:30 IST EDT)
  if (mins >= 720 && mins < 960) return { kind: 'ny', label: 'NY' };
  return null;
}

/**
 * Returns a human-readable session tag for a specific candle timestamp (used when logging Replay trades).
 */
export function getActiveSessionTag(unixSec: number, isIndianMarket = false): string {
  const { mins, weekday } = minutesUtc(unixSec);
  if (isIndianMarket) {
    // Mon–Fri NSE: 09:15–15:30 IST continuous (225–600 UTC min); CAS/F&O to 15:45 IST (615 UTC min)
    if (weekday >= 1 && weekday <= 5 && mins >= 225 && mins < 600) return 'NSE Cash';
    if (weekday >= 1 && weekday <= 5 && mins >= 600 && mins < 615) return 'NSE CAS/F&O';
    return 'NSE Off-Hours';
  }
  if (mins >= 720 && mins < 960) return 'NY KZ';
  if (mins >= 420 && mins < 600) return 'London KZ';
  if (weekday >= 1 && weekday <= 5 && mins >= 225 && mins < 420) return 'NSE / Asia';
  if (mins >= 0 && mins < 420) return 'Asia';
  return 'Off-Killzone';
}

/**
 * Groups consecutive intraday candles into background session shading bands.
 * Skips 4H/1D timeframes where session bands span single bars and add noise.
 */
export function computeSessionBands(candles: OHLCV[], tf: Timeframe, mode: SessionMode): SessionBand[] {
  if (mode === 'off' || tf === '4h' || tf === '1d' || candles.length === 0) return [];

  const bands: SessionBand[] = [];
  let cur: { kind: SessionBand['kind']; label: string; dayKey: string; fromTime: number; toTime: number } | null = null;

  for (const c of candles) {
    const info = classifyMinute(c.time, mode);
    const { dayKey } = minutesUtc(c.time);

    if (!info) {
      if (cur) {
        bands.push({ id: `${cur.kind}-${cur.fromTime}`, label: cur.label, fromTime: cur.fromTime, toTime: cur.toTime, kind: cur.kind });
        cur = null;
      }
      continue;
    }

    if (cur && cur.kind === info.kind && cur.dayKey === dayKey) {
      cur.toTime = c.time;
    } else {
      if (cur) {
        bands.push({ id: `${cur.kind}-${cur.fromTime}`, label: cur.label, fromTime: cur.fromTime, toTime: cur.toTime, kind: cur.kind });
      }
      cur = { kind: info.kind, label: info.label, dayKey, fromTime: c.time, toTime: c.time };
    }
  }

  if (cur) {
    bands.push({ id: `${cur.kind}-${cur.fromTime}`, label: cur.label, fromTime: cur.fromTime, toTime: cur.toTime, kind: cur.kind });
  }

  return bands.slice(-45);
}

export function formatBarTimestamp(unixSec: number, tz: DisplayTZ): string {
  const shifted = new Date((unixSec + (tz === 'IST' ? IST_OFFSET_SEC : 0)) * 1000);
  const dd = String(shifted.getUTCDate()).padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mm = months[shifted.getUTCMonth()];
  const hh = String(shifted.getUTCHours()).padStart(2, '0');
  const mi = String(shifted.getUTCMinutes()).padStart(2, '0');
  return `${dd} ${mm} ${hh}:${mi} ${tz}`;
}
