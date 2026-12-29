import type { MarketSeries, OHLCV, SymbolMeta, Timeframe } from '../types/market';
import { aggregateBySeconds } from './candleMath';

export type HistoryDepth = 240 | 1200 | 2400;

export const HISTORY_DEPTH_OPTIONS: { value: HistoryDepth; label: string }[] = [
  { value: 240, label: '240b' },
  { value: 1200, label: '1.2k' },
  { value: 2400, label: '2.4k' },
];

export const SYMBOLS: SymbolMeta[] = [
  {
    id: 'BTCUSD',
    label: 'BTC / USD',
    shortLabel: 'BTC',
    category: 'crypto',
    feed: 'coinbase',
    coinbaseProduct: 'BTC-USD',
    snapshotFile: '/datasets/btcusd-15m.json',
    decimals: 2,
    note: 'Live + paginated historical candles directly from Coinbase Exchange public feed.',
  },
  {
    id: 'ETHUSD',
    label: 'ETH / USD',
    shortLabel: 'ETH',
    category: 'crypto',
    feed: 'coinbase',
    coinbaseProduct: 'ETH-USD',
    snapshotFile: '/datasets/btcusd-15m.json',
    decimals: 2,
    note: 'Live + paginated historical candles directly from Coinbase Exchange public feed.',
  },
  {
    id: 'SOLUSD',
    label: 'SOL / USD',
    shortLabel: 'SOL',
    category: 'crypto',
    feed: 'coinbase',
    coinbaseProduct: 'SOL-USD',
    snapshotFile: '/datasets/btcusd-15m.json',
    decimals: 2,
    note: 'Live + paginated historical candles directly from Coinbase Exchange public feed.',
  },
  {
    id: 'XAUUSD',
    label: 'XAU / USD (Gold)',
    shortLabel: 'GOLD',
    category: 'commodity',
    feed: 'snapshot',
    snapshotFile: '/datasets/xauusd-15m.json',
    decimals: 2,
    note: 'Curated historical-style snapshot for zero-cost static practice (15m base; Coinbase is used for real deep history).',
  },
  {
    id: 'EURUSD',
    label: 'EUR / USD',
    shortLabel: 'EUR/USD',
    category: 'forex',
    feed: 'snapshot',
    snapshotFile: '/datasets/eurusd-15m.json',
    decimals: 5,
    note: 'Curated historical-style snapshot for zero-cost static practice (15m base; Coinbase is used for real deep history).',
  },
  {
    id: 'NIFTY50',
    label: 'NIFTY 50',
    shortLabel: 'NIFTY',
    category: 'index',
    feed: 'snapshot',
    snapshotFile: '/datasets/nifty50-15m.json',
    decimals: 2,
    note: 'Curated historical-style snapshot (free live NSE intraday APIs require a paid broker feed).',
  },
];

export const TIMEFRAMES: { id: Timeframe; label: string; seconds: number }[] = [
  { id: '1m', label: '1m', seconds: 60 },
  { id: '5m', label: '5m', seconds: 300 },
  { id: '15m', label: '15m', seconds: 900 },
  { id: '1h', label: '1H', seconds: 3600 },
  { id: '4h', label: '4H', seconds: 14400 },
  { id: '1d', label: '1D', seconds: 86400 },
];

const memoryCache = new Map<string, { ts: number; series: MarketSeries }>();

function ttlFor(tf: Timeframe, limit: HistoryDepth): number {
  if (limit >= 1200) return 300_000; // deep historical pulls stay cached 5 min
  if (tf === '1m' || tf === '5m') return 15_000;
  if (tf === '15m') return 30_000;
  if (tf === '1h' || tf === '4h') return 60_000;
  return 300_000;
}

const COINBASE_OFFLINE_CACHE = 'smc-atlas-coinbase-v1';

async function readOfflineCache(key: string): Promise<{ ts: number; series: MarketSeries } | null> {
  if (typeof window === 'undefined' || !('caches' in window)) return null;
  try {
    const cache = await window.caches.open(COINBASE_OFFLINE_CACHE);
    const hit = await cache.match(`https://smc-atlas.local/cache/${encodeURIComponent(key)}`);
    if (!hit) return null;
    const data = (await hit.json()) as { ts?: number; series?: MarketSeries };
    if (!data?.series || !Array.isArray(data.series.candles) || !Number.isFinite(data.ts)) return null;
    return { ts: data.ts!, series: data.series };
  } catch {
    return null;
  }
}

async function writeOfflineCache(key: string, ts: number, series: MarketSeries): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await window.caches.open(COINBASE_OFFLINE_CACHE);
    const res = new Response(JSON.stringify({ ts, series }), {
      headers: { 'Content-Type': 'application/json' },
    });
    await cache.put(`https://smc-atlas.local/cache/${encodeURIComponent(key)}`, res);
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function isAbortError(err: unknown): boolean {
  return err instanceof DOMException && err.name === 'AbortError';
}

function normalizeCoinbase(rows: number[][]): OHLCV[] {
  const byTime = new Map<number, OHLCV>();
  for (const r of rows) {
    if (!Array.isArray(r) || r.length < 5) continue;
    const [time, low, high, open, close, volume] = r;
    if (
      !Number.isFinite(time) ||
      !Number.isFinite(open) ||
      !Number.isFinite(high) ||
      !Number.isFinite(low) ||
      !Number.isFinite(close)
    ) {
      continue;
    }
    byTime.set(time, {
      time,
      open,
      high,
      low,
      close,
      volume: Number.isFinite(volume) ? volume : 0,
    });
  }
  return Array.from(byTime.values()).sort((a, b) => a.time - b.time);
}

async function fetchCoinbasePage(
  product: string,
  granularity: number,
  startSec?: number,
  endSec?: number,
  parentSignal?: AbortSignal
): Promise<OHLCV[]> {
  if (parentSignal?.aborted) throw new DOMException('Aborted', 'AbortError');
  const controller = new AbortController();
  const onParentAbort = () => controller.abort();
  parentSignal?.addEventListener('abort', onParentAbort, { once: true });
  const timeoutId = window.setTimeout(() => controller.abort(), 7000);
  try {
    const params = new URLSearchParams({ granularity: String(granularity) });
    if (startSec !== undefined && endSec !== undefined) {
      params.set('start', new Date(startSec * 1000).toISOString());
      params.set('end', new Date(endSec * 1000).toISOString());
    }
    const url = `https://api.exchange.coinbase.com/products/${product}/candles?${params.toString()}`;
    const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = (await res.json()) as number[][];
    return normalizeCoinbase(raw);
  } finally {
    window.clearTimeout(timeoutId);
    parentSignal?.removeEventListener('abort', onParentAbort);
  }
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) return Promise.reject(new DOMException('Aborted', 'AbortError'));
  return new Promise((resolve, reject) => {
    const id = window.setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      window.clearTimeout(id);
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

async function fetchCoinbase(
  meta: SymbolMeta,
  tf: Timeframe,
  limit: HistoryDepth,
  onProgress?: (loaded: number, target: number) => void,
  signal?: AbortSignal
): Promise<MarketSeries> {
  const granularity =
    tf === '1m' ? 60 : tf === '5m' ? 300 : tf === '15m' ? 900 : tf === '1h' || tf === '4h' ? 3600 : 86400;

  // Coinbase returns up to 300 bars per request; 4H aggregates 1H bars (8 pages × 290 ≈ ~580 4H bars max).
  const rawTarget = tf === '4h' ? Math.min(limit * 4, 2400) : limit;
  const maxPages = Math.min(8, Math.ceil(rawTarget / 290));
  const displayTarget = tf === '4h' ? Math.min(limit, Math.floor((maxPages * 290) / 4)) : limit;
  const merged = new Map<number, OHLCV>();

  let endSec = Math.floor(Date.now() / 1000);
  const windowSpan = granularity * 290;

  for (let page = 0; page < maxPages; page++) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    const startSec = endSec - windowSpan;
    const rows =
      page === 0 && limit <= 240
        ? await fetchCoinbasePage(meta.coinbaseProduct!, granularity, undefined, undefined, signal)
        : await fetchCoinbasePage(meta.coinbaseProduct!, granularity, startSec, endSec, signal);

    if (rows.length === 0) break;
    for (const r of rows) merged.set(r.time, r);

    const effectiveCount = tf === '4h' ? Math.floor(merged.size / 4) : merged.size;
    onProgress?.(Math.min(displayTarget, effectiveCount), displayTarget);

    if (merged.size >= rawTarget || rows.length < 20) break;
    endSec = rows[0].time - granularity;
    if (page < maxPages - 1) await sleep(110, signal);
  }

  let candles = Array.from(merged.values()).sort((a, b) => a.time - b.time);
  if (tf === '4h') {
    candles = aggregateBySeconds(candles, 14400);
  }
  if (candles.length < 10) throw new Error('Insufficient candle rows');

  const finalCandles = candles.slice(-limit);
  return {
    symbol: meta.id,
    displayName: meta.label,
    timeframe: tf,
    freshness: 'live',
    source: finalCandles.length > 300 ? `Coinbase Exchange (${finalCandles.length} real bars)` : 'Coinbase Exchange',
    asOf: new Date().toISOString(),
    decimals: meta.decimals,
    candles: finalCandles,
  };
}

async function fetchSnapshot(meta: SymbolMeta, tf: Timeframe, signal?: AbortSignal): Promise<MarketSeries> {
  const file = meta.snapshotFile ?? '/datasets/btcusd-15m.json';
  const res = await fetch(file, { signal });
  if (!res.ok) throw new Error(`Snapshot HTTP ${res.status}`);
  const data = (await res.json()) as MarketSeries;

  let candles = [...data.candles].sort((a, b) => a.time - b.time);
  if (tf === '1h') candles = aggregateBySeconds(candles, 3600);
  else if (tf === '4h') candles = aggregateBySeconds(candles, 14400);
  else if (tf === '1d') candles = aggregateBySeconds(candles, 86400);

  return {
    symbol: meta.id,
    displayName: meta.label,
    timeframe: tf,
    freshness: 'snapshot',
    source: 'Curated Snapshot',
    asOf: data.asOf,
    decimals: meta.decimals,
    candles,
  };
}

export async function loadMarketSeries(
  symbolId: string,
  tf: Timeframe,
  forceRefresh = false,
  limit: HistoryDepth = 240,
  onProgress?: (loaded: number, target: number) => void,
  signal?: AbortSignal
): Promise<{ series: MarketSeries; warning?: string }> {
  const meta = SYMBOLS.find((s) => s.id === symbolId) ?? SYMBOLS[0];
  const effectiveLimit: HistoryDepth = meta.feed === 'coinbase' ? limit : 240;
  const cacheKey = `${meta.id}:${tf}:${effectiveLimit}`;
  const cached = memoryCache.get(cacheKey);

  if (!forceRefresh && cached && Date.now() - cached.ts < ttlFor(tf, effectiveLimit)) {
    return { series: cached.series };
  }

  if (meta.feed === 'coinbase') {
    try {
      const series = await fetchCoinbase(meta, tf, effectiveLimit, onProgress, signal);
      const now = Date.now();
      memoryCache.set(cacheKey, { ts: now, series });
      void writeOfflineCache(cacheKey, now, series);
      return { series };
    } catch (err) {
      if (signal?.aborted || isAbortError(err)) {
        // Distinguish user/switch cancellation from internal 7s page timeout
        if (signal?.aborted) throw err;
      }
      if (cached) {
        return {
          series: { ...cached.series, freshness: 'cached' },
          warning: 'Live feed unreachable — showing last cached candles.',
        };
      }
      const diskCached = await readOfflineCache(cacheKey);
      if (diskCached) {
        const ageMin = Math.max(1, Math.round((Date.now() - diskCached.ts) / 60_000));
        return {
          series: { ...diskCached.series, freshness: 'cached' },
          warning: `Live feed unreachable — showing offline cached Coinbase bars (~${ageMin} min old).`,
        };
      }
      if (meta.id === 'BTCUSD') {
        const snap = await fetchSnapshot(meta, tf, signal);
        return {
          series: snap,
          warning: `Live Coinbase feed unreachable right now — showing offline BTC snapshot (${snap.candles.length} bars).`,
        };
      }
      throw new Error(`Unable to reach live ${meta.label} feed right now. Check connection or switch to BTC/Snapshot symbols.`);
    }
  }

  const snap = await fetchSnapshot(meta, tf, signal);
  memoryCache.set(cacheKey, { ts: Date.now(), series: snap });
  return { series: snap };
}

export function availableTimeframesFor(symbolId: string): Timeframe[] {
  const meta = SYMBOLS.find((s) => s.id === symbolId);
  if (meta?.feed === 'snapshot') return ['15m', '1h', '4h'];
  return ['1m', '5m', '15m', '1h', '4h', '1d'];
}
