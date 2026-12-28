import type { MarketSeries, OHLCV, SymbolMeta, Timeframe } from '../types/market';
import { aggregateBySeconds } from './candleMath';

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
    note: 'Live candles from Coinbase Exchange public feed with offline snapshot fallback.',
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
    note: 'Live candles from Coinbase Exchange public feed.',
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
    note: 'Live candles from Coinbase Exchange public feed.',
  },
  {
    id: 'XAUUSD',
    label: 'XAU / USD (Gold)',
    shortLabel: 'GOLD',
    category: 'commodity',
    feed: 'snapshot',
    snapshotFile: '/datasets/xauusd-15m.json',
    decimals: 2,
    note: 'Curated historical-style snapshot for zero-cost static practice (15m base, aggregates cleanly to 1H & 4H).',
  },
  {
    id: 'EURUSD',
    label: 'EUR / USD',
    shortLabel: 'EUR/USD',
    category: 'forex',
    feed: 'snapshot',
    snapshotFile: '/datasets/eurusd-15m.json',
    decimals: 5,
    note: 'Curated historical-style snapshot for zero-cost static practice (15m base, aggregates cleanly to 1H & 4H).',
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

function ttlFor(tf: Timeframe): number {
  if (tf === '1m' || tf === '5m') return 15_000;
  if (tf === '15m') return 30_000;
  if (tf === '1h' || tf === '4h') return 60_000;
  return 300_000;
}

function normalizeCoinbase(rows: number[][]): OHLCV[] {
  const byTime = new Map<number, OHLCV>();
  for (const r of rows) {
    if (!Array.isArray(r) || r.length < 5) continue;
    const [time, low, high, open, close, volume] = r;
    if (!Number.isFinite(time)) continue;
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

async function fetchCoinbase(meta: SymbolMeta, tf: Timeframe): Promise<MarketSeries> {
  const granularity =
    tf === '1m' ? 60 : tf === '5m' ? 300 : tf === '15m' ? 900 : tf === '1h' || tf === '4h' ? 3600 : 86400;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 7000);

  try {
    const url = `https://api.exchange.coinbase.com/products/${meta.coinbaseProduct}/candles?granularity=${granularity}`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = (await res.json()) as number[][];
    let candles = normalizeCoinbase(raw);
    if (tf === '4h') {
      candles = aggregateBySeconds(candles, 14400);
    }
    if (candles.length < 10) throw new Error('Insufficient candle rows');
    return {
      symbol: meta.id,
      displayName: meta.label,
      timeframe: tf,
      freshness: 'live',
      source: 'Coinbase Exchange',
      asOf: new Date().toISOString(),
      decimals: meta.decimals,
      candles: candles.slice(-240),
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function fetchSnapshot(meta: SymbolMeta, tf: Timeframe): Promise<MarketSeries> {
  const file = meta.snapshotFile ?? '/datasets/btcusd-15m.json';
  const res = await fetch(file);
  if (!res.ok) throw new Error(`Snapshot HTTP ${res.status}`);
  const data = (await res.json()) as MarketSeries;

  let candles = [...data.candles].sort((a, b) => a.time - b.time);
  // Snapshot files use 15m base bars; aggregate cleanly for 1H/4H/1D views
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
  forceRefresh = false
): Promise<{ series: MarketSeries; warning?: string }> {
  const meta = SYMBOLS.find((s) => s.id === symbolId) ?? SYMBOLS[0];
  const cacheKey = `${meta.id}:${tf}`;
  const cached = memoryCache.get(cacheKey);

  if (!forceRefresh && cached && Date.now() - cached.ts < ttlFor(tf)) {
    return { series: cached.series };
  }

  if (meta.feed === 'coinbase') {
    try {
      const series = await fetchCoinbase(meta, tf);
      memoryCache.set(cacheKey, { ts: Date.now(), series });
      return { series };
    } catch {
      // Return previous live cache if available
      if (cached) {
        return {
          series: { ...cached.series, freshness: 'cached' },
          warning: 'Live feed unreachable — showing last cached candles.',
        };
      }
      // Graceful fallback only for BTCUSD (matching scale snapshot)
      if (meta.id === 'BTCUSD') {
        const snap = await fetchSnapshot(meta, tf);
        return {
          series: snap,
          warning: 'Live Coinbase feed unreachable right now — showing offline BTC snapshot.',
        };
      }
      throw new Error(`Unable to reach live ${meta.label} feed right now. Check connection or switch to BTC/Snapshot symbols.`);
    }
  }

  const snap = await fetchSnapshot(meta, tf);
  memoryCache.set(cacheKey, { ts: Date.now(), series: snap });
  return { series: snap };
}

export function availableTimeframesFor(symbolId: string): Timeframe[] {
  const meta = SYMBOLS.find((s) => s.id === symbolId);
  if (meta?.feed === 'snapshot') return ['15m', '1h', '4h'];
  return ['1m', '5m', '15m', '1h', '4h', '1d'];
}
