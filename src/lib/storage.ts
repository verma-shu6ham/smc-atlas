import type { AppState, ChartBookmark, PaperTrade } from '../types/curriculum';

const STORAGE_KEY = 'smc_atlas_state_v1';

export const DEFAULT_STATE: AppState = {
  theme: 'dark',
  defaultSymbol: 'BTCUSD',
  defaultTimeframe: '15m',
  progress: {},
  bookmarks: [],
  trades: [],
  updatedAt: new Date().toISOString(),
};

function sanitizeBookmarks(input: unknown): ChartBookmark[] {
  if (!Array.isArray(input)) return [];
  return input.filter(
    (b): b is ChartBookmark =>
      Boolean(b) &&
      typeof b === 'object' &&
      typeof (b as ChartBookmark).id === 'string' &&
      typeof (b as ChartBookmark).symbol === 'string' &&
      typeof (b as ChartBookmark).note === 'string'
  );
}

function sanitizeTrades(input: unknown): PaperTrade[] {
  if (!Array.isArray(input)) return [];
  return input.filter(
    (t): t is PaperTrade =>
      Boolean(t) &&
      typeof t === 'object' &&
      typeof (t as PaperTrade).id === 'string' &&
      typeof (t as PaperTrade).symbol === 'string' &&
      typeof (t as PaperTrade).direction === 'string'
  );
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      defaultSymbol: typeof parsed.defaultSymbol === 'string' ? parsed.defaultSymbol : 'BTCUSD',
      defaultTimeframe:
        parsed.defaultTimeframe && ['1m', '5m', '15m', '1h', '4h', '1d'].includes(parsed.defaultTimeframe)
          ? parsed.defaultTimeframe
          : '15m',
      progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
      bookmarks: sanitizeBookmarks(parsed.bookmarks),
      trades: sanitizeTrades(parsed.trades),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveAppState(state: AppState): void {
  try {
    const next: AppState = { ...state, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage quota exceeded or private browsing restricted
  }
}

export function exportStateJson(state: AppState): string {
  return JSON.stringify(
    {
      app: 'smc-atlas',
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2
  );
}

export function parseImportedState(rawText: string): AppState {
  const parsed = JSON.parse(rawText) as { app?: string; state?: Partial<AppState> };
  const candidate = parsed?.state ?? (parsed as Partial<AppState>);
  if (!candidate || typeof candidate !== 'object') {
    throw new Error('Backup file format is invalid.');
  }

  return {
    theme: candidate.theme === 'light' ? 'light' : 'dark',
    defaultSymbol: typeof candidate.defaultSymbol === 'string' ? candidate.defaultSymbol : 'BTCUSD',
    defaultTimeframe:
      candidate.defaultTimeframe && ['1m', '5m', '15m', '1h', '4h', '1d'].includes(candidate.defaultTimeframe)
        ? candidate.defaultTimeframe
        : '15m',
    progress: candidate.progress && typeof candidate.progress === 'object' ? candidate.progress : {},
    bookmarks: sanitizeBookmarks(candidate.bookmarks),
    trades: sanitizeTrades(candidate.trades),
    updatedAt: new Date().toISOString(),
  };
}
