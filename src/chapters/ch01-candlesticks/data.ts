import type { QuizQuestion } from '../../types/curriculum';
import type { OHLCV } from '../../types/market';

export interface CandlePreset {
  id: string;
  label: string;
  ohlc: { open: number; high: number; low: number; close: number };
}

export const CANDLE_PRESETS: CandlePreset[] = [
  { id: 'bull-drive', label: 'Bull Drive', ohlc: { open: 102, high: 122, low: 100, close: 120 } },
  { id: 'bear-drive', label: 'Bear Drive', ohlc: { open: 120, high: 122, low: 100, close: 102 } },
  { id: 'bull-rej', label: 'Lower Rejection', ohlc: { open: 115, high: 119, low: 98, close: 118 } },
  { id: 'bear-rej', label: 'Upper Sweep', ohlc: { open: 105, high: 124, low: 102, close: 103 } },
  { id: 'doji', label: 'Indecision Doji', ohlc: { open: 111, high: 122, low: 100, close: 111.5 } },
  { id: 'fake-close', label: 'Weak Breakout', ohlc: { open: 107, high: 124, low: 105, close: 109 } },
];

export interface CompressionScenario {
  id: string;
  label: string;
  headline: string;
  takeaway: string;
  bars: OHLCV[];
}

export const COMPRESSION_SCENARIOS: CompressionScenario[] = [
  {
    id: 'sweep-rej',
    label: 'Fake Breakout / Sweep',
    headline: '15m rallied hard, swept highs, and slammed back down',
    takeaway: 'On the 1H chart you only see one sharp upper wick — inside, buyers got trapped above the prior high.',
    bars: [
      { time: 1, open: 106, high: 112, low: 105, close: 111 },
      { time: 2, open: 111, high: 122, low: 110.5, close: 120.5 },
      { time: 3, open: 120.5, high: 123, low: 112, close: 113 },
      { time: 4, open: 113, high: 114, low: 103.5, close: 104.5 },
    ],
  },
  {
    id: 'v-reversal',
    label: 'V-Shape Reversal',
    headline: 'Sellers dumped for 30 minutes, buyers reclaimed everything',
    takeaway: 'The 1H bar closes green with a huge lower wick — hiding the panic drop and absorption inside bars 2 & 3.',
    bars: [
      { time: 1, open: 113, high: 114, low: 106, close: 107 },
      { time: 2, open: 107, high: 108, low: 98.5, close: 100 },
      { time: 3, open: 100, high: 112, low: 99, close: 111 },
      { time: 4, open: 111, high: 118.5, low: 110, close: 117 },
    ],
  },
  {
    id: 'trend-exp',
    label: 'Clean Expansion',
    headline: 'Four orderly pushes higher with barely any pullback',
    takeaway: 'Produces a full-bodied 1H displacement candle — clear one-sided conviction without major rejection.',
    bars: [
      { time: 1, open: 100, high: 105.5, low: 99.5, close: 105 },
      { time: 2, open: 105, high: 111, low: 104, close: 110 },
      { time: 3, open: 110, high: 117, low: 109.2, close: 116.5 },
      { time: 4, open: 116.5, high: 123, low: 115.8, close: 122 },
    ],
  },
  {
    id: 'range-chop',
    label: 'Range Chop',
    headline: 'Price bounced inside a narrow box for the full hour',
    takeaway: 'Two-sided wicks create a neutral 1H spinning top — telling you to stay patient until liquidity moves.',
    bars: [
      { time: 1, open: 110, high: 116, low: 108.5, close: 114.5 },
      { time: 2, open: 114.5, high: 115.5, low: 105.5, close: 106.5 },
      { time: 3, open: 106.5, high: 114, low: 105, close: 113 },
      { time: 4, open: 113, high: 114.5, low: 108, close: 109.5 },
    ],
  },
];

export interface SpotDrill {
  id: string;
  title: string;
  prompt: string;
  correctIndex: number;
  explanation: string;
  candles: OHLCV[];
}

export const SPOT_DRILLS: SpotDrill[] = [
  {
    id: 'drill-lower-wick',
    title: 'Drill 1 of 3 — Buyer Rejection',
    prompt: 'Tap the candle showing the strongest buyer rejection from the lows.',
    correctIndex: 6,
    explanation:
      'Candle #7 pushed sharply down to 92.2 (sweeping below earlier lows) and closed all the way back near its high at 99.6 — over 75% lower wick absorption.',
    candles: [
      { time: 1, open: 103, high: 105, low: 101.5, close: 104 },
      { time: 2, open: 104, high: 106, low: 102, close: 102.5 },
      { time: 3, open: 102.5, high: 103.5, low: 99, close: 99.8 },
      { time: 4, open: 99.8, high: 101.5, low: 97.5, close: 98.2 },
      { time: 5, open: 98.2, high: 99.5, low: 96.5, close: 97.2 },
      { time: 6, open: 97.2, high: 98.2, low: 95.8, close: 96.4 },
      { time: 7, open: 98.5, high: 100.4, low: 92.2, close: 99.8 },
      { time: 8, open: 99.8, high: 104.5, low: 99.2, close: 103.8 },
      { time: 9, open: 103.8, high: 107.2, low: 103.1, close: 106.5 },
      { time: 10, open: 106.5, high: 108.4, low: 105.0, close: 107.8 },
    ],
  },
  {
    id: 'drill-displacement',
    title: 'Drill 2 of 3 — Bearish Conviction',
    prompt: 'Tap the full-bodied bearish displacement candle showing decisive seller control.',
    correctIndex: 5,
    explanation:
      'Candle #6 opened near its high (106.8) and closed near its low (98.0) with tiny wicks — classic one-sided bearish expansion breaking straight through prior consolidation.',
    candles: [
      { time: 1, open: 104, high: 106, low: 103, close: 105.2 },
      { time: 2, open: 105.2, high: 107.4, low: 104.4, close: 106.0 },
      { time: 3, open: 106.0, high: 108.2, low: 104.8, close: 105.6 },
      { time: 4, open: 105.6, high: 107.8, low: 105.0, close: 106.6 },
      { time: 5, open: 106.6, high: 107.6, low: 105.8, close: 106.9 },
      { time: 6, open: 106.8, high: 107.2, low: 97.6, close: 98.0 },
      { time: 7, open: 98.0, high: 100.2, low: 96.4, close: 97.0 },
      { time: 8, open: 97.0, high: 99.6, low: 95.8, close: 98.8 },
      { time: 9, open: 98.8, high: 99.4, low: 94.5, close: 95.2 },
      { time: 10, open: 95.2, high: 96.8, low: 93.8, close: 94.5 },
    ],
  },
  {
    id: 'drill-upper-sweep',
    title: 'Drill 3 of 3 — Upper Wick Rejection',
    prompt: 'Tap the candle that spiked above resistance (~105) and got violently rejected back below.',
    correctIndex: 4,
    explanation:
      'Candle #5 poked all the way to 111.0 (triggering resting buy orders & stops above 105), yet closed all the way back at 102.6 — clear upper-wick rejection.',
    candles: [
      { time: 1, open: 100.0, high: 104.8, low: 99.4, close: 104.0 },
      { time: 2, open: 104.0, high: 104.6, low: 101.2, close: 101.8 },
      { time: 3, open: 101.8, high: 104.9, low: 101.0, close: 104.3 },
      { time: 4, open: 104.3, high: 105.0, low: 102.5, close: 103.5 },
      { time: 5, open: 103.5, high: 111.0, low: 102.2, close: 102.6 },
      { time: 6, open: 102.6, high: 103.2, low: 97.4, close: 98.0 },
      { time: 7, open: 98.0, high: 99.5, low: 95.0, close: 95.6 },
      { time: 8, open: 95.6, high: 97.8, low: 94.6, close: 96.8 },
      { time: 9, open: 96.8, high: 97.2, low: 92.8, close: 93.4 },
      { time: 10, open: 93.4, high: 94.5, low: 91.5, close: 92.2 },
    ],
  },
];

export const CH01_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'A candle opens at 100, rallies to 112, dips to 98, and closes at 101. What is the dominant story?',
    options: [
      'Strong bullish breakout because the close ended green',
      'Heavy seller rejection from the highs (long upper wick)',
      'Clean range expansion driven equally by buyers and sellers',
      'Uncontested buyer control straight through the close',
    ],
    correctIndex: 1,
    explanation:
      'Even though Close (101) > Open (100) makes it green, 11 of its 14-point range is upper wick — sellers rejected almost the entire rally.',
  },
  {
    id: 'q2',
    prompt: 'How are the Open, High, Low, and Close of a single 1H candle built from its four 15m candles?',
    options: [
      'Average of the four opens, highs, lows, and closes',
      'Highest open and lowest close of the four bars',
      'First 15m Open, highest High, lowest Low, fourth 15m Close',
      'Fourth 15m Open and first 15m Close',
    ],
    correctIndex: 2,
    explanation:
      'Timeframe aggregation always keeps the opening price of the first sub-bar, extreme High/Low across all sub-bars, and closing price of the final sub-bar.',
  },
  {
    id: 'q3',
    prompt: 'Which candle body percentage best represents clean institutional displacement (conviction)?',
    options: [
      'Under 15% body with long wicks on both ends',
      '75%–95% body closing right near the high or low',
      '30% body right in the middle of the range',
      'Color alone tells you conviction, body size does not matter',
    ],
    correctIndex: 1,
    explanation:
      'Full-bodied candles closing near their extremes show one side controlled almost the entire auction without letting price pull back.',
  },
  {
    id: 'q4',
    prompt: 'Why can buying every long lower-wick "hammer" candle blindly lose money over time?',
    options: [
      'Lower wicks only ever predict downward continuation',
      'A long lower wick only carries real odds in context — at meaningful liquidity/structure levels with follow-through',
      'Hammers only work on daily charts, never on intraday charts',
    ],
    correctIndex: 1,
    explanation:
      'A random pin bar in the middle of chop often fails. SMC waits for rejection wicks at meaningful levels plus subsequent confirmation (Parts II–III).',
  },
  {
    id: 'q5',
    prompt: 'Two 1H charts show an identical Doji candle. Why might their next moves differ completely?',
    options: [
      'Identical 1H OHLC values always imply identical lower-timeframe order flow',
      'One Doji may hide a fake breakout sweep inside the 15m bars while the other hides quiet sideways chop',
      'The closing price of a Doji is ignored when calculating 15m swings',
    ],
    correctIndex: 1,
    explanation:
      'Higher-timeframe candles compress lower-timeframe battles. Dropping one timeframe down reveals whether price swept an extreme or just drifted sideways.',
  },
];
