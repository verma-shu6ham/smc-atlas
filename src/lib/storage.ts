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

const VALID_TIMEFRAMES = ['1m', '5m', '15m', '1h', '4h', '1d'] as const;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function isFiniteNum(val: unknown): val is number {
  return typeof val === 'number' && Number.isFinite(val);
}

function sanitizeProgress(input: unknown): Record<string, AppState['progress'][string]> {
  if (!isPlainObject(input)) return {};
  const out: Record<string, AppState['progress'][string]> = {};
  for (const key of Object.keys(input)) {
    if (FORBIDDEN_KEYS.has(key) || !/^[a-z0-9_-]{1,32}$/i.test(key)) continue;
    const raw = input[key];
    if (!isPlainObject(raw)) continue;
    if (typeof raw.completed !== 'boolean') continue;
    const bestQuizScore =
      raw.bestQuizScore === null || isFiniteNum(raw.bestQuizScore) ? raw.bestQuizScore : null;
    const quizTotal = isFiniteNum(raw.quizTotal) && raw.quizTotal >= 0 ? raw.quizTotal : 0;
    const drillsPassed = isFiniteNum(raw.drillsPassed) && raw.drillsPassed >= 0 ? raw.drillsPassed : 0;
    out[key] = {
      completed: raw.completed,
      bestQuizScore,
      quizTotal,
      drillsPassed,
      ...(typeof raw.completedAt === 'string' ? { completedAt: raw.completedAt } : {}),
    };
  }
  return out;
}

function sanitizeBookmarks(input: unknown): ChartBookmark[] {
  if (!Array.isArray(input)) return [];
  const out: ChartBookmark[] = [];
  for (const b of input) {
    if (!isPlainObject(b)) continue;
    if (
      typeof b.id !== 'string' ||
      typeof b.symbol !== 'string' ||
      typeof b.timeframe !== 'string' ||
      typeof b.chapterRef !== 'string' ||
      typeof b.note !== 'string' ||
      typeof b.createdAt !== 'string'
    ) {
      continue;
    }
    out.push({
      id: b.id,
      symbol: b.symbol,
      timeframe: b.timeframe,
      chapterRef: b.chapterRef,
      note: b.note,
      createdAt: b.createdAt,
      ...(typeof b.priceHint === 'string' ? { priceHint: b.priceHint } : {}),
    });
  }
  return out;
}

function sanitizeTrades(input: unknown): PaperTrade[] {
  if (!Array.isArray(input)) return [];
  const validDir = new Set(['long', 'short', 'pass']);
  const validOutcome = new Set(['open', 'win', 'loss', 'breakeven', 'pass']);
  const out: PaperTrade[] = [];
  for (const t of input) {
    if (!isPlainObject(t)) continue;
    if (
      typeof t.id !== 'string' ||
      typeof t.symbol !== 'string' ||
      typeof t.timeframe !== 'string' ||
      typeof t.direction !== 'string' ||
      !validDir.has(t.direction) ||
      typeof t.setupTag !== 'string' ||
      !isFiniteNum(t.entryTime) ||
      !isFiniteNum(t.entryPrice) ||
      !isFiniteNum(t.riskPct) ||
      !isFiniteNum(t.feeBps) ||
      typeof t.outcome !== 'string' ||
      !validOutcome.has(t.outcome) ||
      !isFiniteNum(t.rMultiple) ||
      typeof t.createdAt !== 'string'
    ) {
      continue;
    }
    out.push({
      id: t.id,
      symbol: t.symbol,
      timeframe: t.timeframe,
      direction: t.direction as PaperTrade['direction'],
      setupTag: t.setupTag,
      entryTime: t.entryTime,
      entryPrice: t.entryPrice,
      riskPct: t.riskPct,
      feeBps: t.feeBps,
      outcome: t.outcome as PaperTrade['outcome'],
      rMultiple: t.rMultiple,
      createdAt: t.createdAt,
      ...(isFiniteNum(t.stopLoss) ? { stopLoss: t.stopLoss } : {}),
      ...(isFiniteNum(t.takeProfit) ? { takeProfit: t.takeProfit } : {}),
      ...(isFiniteNum(t.exitTime) ? { exitTime: t.exitTime } : {}),
      ...(isFiniteNum(t.exitPrice) ? { exitPrice: t.exitPrice } : {}),
      ...(typeof t.regime === 'string' ? { regime: t.regime } : {}),
      ...(typeof t.session === 'string' ? { session: t.session } : {}),
      ...(typeof t.note === 'string' ? { note: t.note } : {}),
    });
  }
  return out;
}

function hydrateState(candidate: Record<string, unknown>, updatedAtFallback?: string): AppState {
  const tf = candidate.defaultTimeframe;
  return {
    theme: candidate.theme === 'light' ? 'light' : 'dark',
    defaultSymbol: typeof candidate.defaultSymbol === 'string' ? candidate.defaultSymbol : 'BTCUSD',
    defaultTimeframe:
      typeof tf === 'string' && (VALID_TIMEFRAMES as readonly string[]).includes(tf)
        ? (tf as AppState['defaultTimeframe'])
        : '15m',
    progress: sanitizeProgress(candidate.progress),
    bookmarks: sanitizeBookmarks(candidate.bookmarks),
    trades: sanitizeTrades(candidate.trades),
    updatedAt:
      typeof candidate.updatedAt === 'string'
        ? candidate.updatedAt
        : updatedAtFallback ?? new Date().toISOString(),
  };
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainObject(parsed)) return DEFAULT_STATE;
    return hydrateState(parsed);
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
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('File is not valid JSON.');
  }
  if (!isPlainObject(parsed)) {
    throw new Error('Backup file must be a JSON object.');
  }
  if ('app' in parsed && parsed.app !== undefined && parsed.app !== 'smc-atlas') {
    throw new Error('This JSON file is not an SMC Atlas backup.');
  }
  if ('schemaVersion' in parsed && parsed.schemaVersion !== undefined) {
    if (!isFiniteNum(parsed.schemaVersion) || parsed.schemaVersion < 1 || parsed.schemaVersion > 2) {
      throw new Error(`Unsupported backup schema version: ${String(parsed.schemaVersion)}.`);
    }
  }
  const hasEnvelope = 'state' in parsed;
  const candidate = hasEnvelope ? parsed.state : parsed;
  if (!isPlainObject(candidate)) {
    throw new Error('Backup file is missing a valid "state" object.');
  }
  const hasKnownKey =
    'progress' in candidate ||
    'bookmarks' in candidate ||
    'trades' in candidate ||
    'theme' in candidate ||
    'defaultSymbol' in candidate;
  if (!hasKnownKey) {
    throw new Error('Backup file does not contain any recognizable SMC Atlas data.');
  }

  return hydrateState(candidate, new Date().toISOString());
}
