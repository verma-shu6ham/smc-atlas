export type ChapterStatus = 'active' | 'planned';

export interface ChapterMeta {
  id: string;
  number: number;
  part: number;
  title: string;
  subtitle: string;
  status: ChapterStatus;
  detectorId?: string;
  topics: string[];
  drillCount?: number;
  quizCount?: number;
}

export interface PartMeta {
  number: number;
  roman: string;
  title: string;
  goal: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterProgress {
  completed: boolean;
  bestQuizScore: number | null;
  quizTotal: number;
  drillsPassed: number;
  completedAt?: string;
}

export interface ChartBookmark {
  id: string;
  symbol: string;
  timeframe: string;
  chapterRef: string;
  note: string;
  priceHint?: string;
  createdAt: string;
}

export interface PaperTrade {
  id: string;
  symbol: string;
  timeframe: string;
  direction: 'long' | 'short' | 'pass';
  setupTag: string;
  entryTime: number;
  entryPrice: number;
  stopLoss?: number;
  takeProfit?: number;
  exitTime?: number;
  exitPrice?: number;
  riskPct: number;
  feeBps: number; // round-trip spread + fees in basis points
  outcome: 'open' | 'win' | 'loss' | 'breakeven' | 'pass';
  rMultiple: number; // net R after feeBps
  regime?: string; // e.g., 'Clean Trend', 'Choppy Range', 'High-Vol Whip'
  session?: string; // e.g., 'Asia', 'London KZ', 'NY KZ', 'NSE Cash'
  note?: string;
  createdAt: string;
}

export interface AppState {
  theme: 'dark' | 'light';
  defaultSymbol: string;
  defaultTimeframe: '1m' | '5m' | '15m' | '1h' | '4h' | '1d';
  progress: Record<string, ChapterProgress>;
  bookmarks: ChartBookmark[];
  trades: PaperTrade[];
  updatedAt: string;
}
