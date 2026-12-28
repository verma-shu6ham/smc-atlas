export type Timeframe = '1m' | '5m' | '15m' | '1h' | '4h' | '1d';

export type DataFreshness = 'live' | 'delayed' | 'snapshot' | 'cached';

export interface OHLCV {
  time: number; // Unix seconds (ascending)
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface SymbolMeta {
  id: string;
  label: string;
  shortLabel: string;
  category: 'crypto' | 'commodity' | 'forex' | 'index';
  feed: 'coinbase' | 'snapshot';
  coinbaseProduct?: string;
  snapshotFile?: string;
  decimals: number;
  note: string;
}

export interface MarketSeries {
  symbol: string;
  displayName: string;
  timeframe: Timeframe;
  freshness: DataFreshness;
  source: string;
  asOf: string;
  decimals: number;
  candles: OHLCV[];
}
