import type { QuizQuestion } from '../../types/curriculum';
import type { OHLCV } from '../../types/market';

// Clean 22-candle wave designed so lookback=1 flags minor swings while lookback=2/3 isolate major swings
export const SWING_LAB_CANDLES: OHLCV[] = [
  { time: 1, open: 100.0, high: 102.2, low: 99.4, close: 101.8 },
  { time: 2, open: 101.8, high: 104.5, low: 101.2, close: 104.1 },
  { time: 3, open: 104.1, high: 106.4, low: 103.5, close: 105.6 },
  { time: 4, open: 105.6, high: 108.8, low: 105.0, close: 107.0 }, // Major High (4)
  { time: 5, open: 107.0, high: 107.4, low: 104.0, close: 104.5 },
  { time: 6, open: 104.5, high: 105.8, low: 103.2, close: 105.2 }, // Tiny noise high? No, minor low (6)
  { time: 7, open: 105.2, high: 106.6, low: 104.2, close: 104.8 }, // Minor high (7)
  { time: 8, open: 104.8, high: 105.1, low: 101.6, close: 102.1 },
  { time: 9, open: 102.1, high: 102.8, low: 100.0, close: 101.5 }, // Major Low (9)
  { time: 10, open: 101.5, high: 105.2, low: 101.2, close: 104.9 },
  { time: 11, open: 104.9, high: 109.1, low: 104.6, close: 108.5 },
  { time: 12, open: 108.5, high: 112.4, low: 108.0, close: 111.6 },
  { time: 13, open: 111.6, high: 114.8, low: 111.0, close: 112.5 }, // Major High (13)
  { time: 14, open: 112.5, high: 113.0, low: 109.6, close: 110.2 },
  { time: 15, open: 110.2, high: 111.8, low: 109.0, close: 111.2 }, // Minor low (15)
  { time: 16, open: 111.2, high: 112.6, low: 108.8, close: 109.2 }, // Minor high (16)
  { time: 17, open: 109.2, high: 109.6, low: 105.8, close: 106.4 },
  { time: 18, open: 106.4, high: 107.6, low: 105.2, close: 107.2 }, // Major Low (18)
  { time: 19, open: 107.2, high: 111.4, low: 106.9, close: 110.8 },
  { time: 20, open: 110.8, high: 116.2, low: 110.2, close: 115.6 }, // Expansion High (20)
  { time: 21, open: 115.6, high: 115.9, low: 112.8, close: 113.4 },
  { time: 22, open: 113.4, high: 114.6, low: 111.8, close: 112.6 },
];

export interface ImpulseComparison {
  id: string;
  label: string;
  impulseTitle: string;
  pullbackTitle: string;
  takeaway: string;
  impulse: OHLCV[];
  pullback: OHLCV[];
}

export const IMPULSE_COMPARISONS: ImpulseComparison[] = [
  {
    id: 'bull-leg',
    label: 'Bullish Trend',
    impulseTitle: 'Impulse Up (4 bars)',
    pullbackTitle: 'Corrective Pullback (7 bars)',
    takeaway:
      'Strong impulse legs move fast with large bodies and minimal candle overlap. Pullbacks grind slowly against the trend with overlapping, indecisive bars.',
    impulse: [
      { time: 1, open: 100, high: 105.5, low: 99.6, close: 105.0 },
      { time: 2, open: 105.0, high: 111.2, low: 104.5, close: 110.6 },
      { time: 3, open: 110.6, high: 116.8, low: 110.0, close: 116.0 },
      { time: 4, open: 116.0, high: 121.0, low: 115.4, close: 120.2 },
    ],
    pullback: [
      { time: 5, open: 120.2, high: 120.8, low: 117.6, close: 118.2 },
      { time: 6, open: 118.2, high: 119.5, low: 116.8, close: 118.9 },
      { time: 7, open: 118.9, high: 119.2, low: 115.8, close: 116.4 },
      { time: 8, open: 116.4, high: 117.8, low: 115.0, close: 117.0 },
      { time: 9, open: 117.0, high: 117.5, low: 114.2, close: 114.8 },
      { time: 10, open: 114.8, high: 116.0, low: 113.4, close: 115.2 },
      { time: 11, open: 115.2, high: 115.8, low: 112.4, close: 113.2 },
    ],
  },
  {
    id: 'bear-leg',
    label: 'Bearish Trend',
    impulseTitle: 'Impulse Down (4 bars)',
    pullbackTitle: 'Corrective Bounce (6 bars)',
    takeaway:
      'In a real downtrend, rallies look labored and choppy while sell-offs expand rapidly. If the bounce suddenly becomes fast and full-bodied, momentum may be flipping.',
    impulse: [
      { time: 1, open: 120, high: 120.6, low: 114.2, close: 114.8 },
      { time: 2, open: 114.8, high: 115.4, low: 109.0, close: 109.6 },
      { time: 3, open: 109.6, high: 110.2, low: 103.8, close: 104.2 },
      { time: 4, open: 104.2, high: 104.8, low: 99.6, close: 100.2 },
    ],
    pullback: [
      { time: 5, open: 100.2, high: 102.6, low: 99.8, close: 102.1 },
      { time: 6, open: 102.1, high: 103.0, low: 100.8, close: 101.2 },
      { time: 7, open: 101.2, high: 104.2, low: 100.9, close: 103.5 },
      { time: 8, open: 103.5, high: 104.5, low: 102.0, close: 102.6 },
      { time: 9, open: 102.6, high: 105.6, low: 102.2, close: 105.0 },
      { time: 10, open: 105.0, high: 106.4, low: 103.8, close: 105.8 },
    ],
  },
];

export const CH03_DRILLS = [
  {
    id: 'swing-high-5',
    title: 'Drill 1 of 2 — Valid 5-Candle Swing High',
    prompt: 'Tap the center candle of the clearest 5-candle Swing High (higher than 2 bars left AND 2 bars right).',
    correctIndex: 4,
    explanation:
      'Candle #5 reaches 114.5 — strictly above #3 (110.0) & #4 (112.4) on the left AND #6 (112.0) & #7 (109.8) on the right.',
    candles: [
      { time: 1, open: 102, high: 104.5, low: 101.2, close: 104 },
      { time: 2, open: 104, high: 106.8, low: 103.4, close: 106.2 },
      { time: 3, open: 106.2, high: 110.0, low: 105.8, close: 109.4 },
      { time: 4, open: 109.4, high: 112.4, low: 108.6, close: 111.8 },
      { time: 5, open: 111.8, high: 114.5, low: 110.6, close: 111.2 },
      { time: 6, open: 111.2, high: 112.0, low: 108.4, close: 108.9 },
      { time: 7, open: 108.9, high: 109.8, low: 106.2, close: 106.8 },
      { time: 8, open: 106.8, high: 108.0, low: 104.8, close: 105.6 },
      { time: 9, open: 105.6, high: 107.2, low: 104.0, close: 106.6 },
    ],
  },
  {
    id: 'swing-low-5',
    title: 'Drill 2 of 2 — Valid 5-Candle Swing Low',
    prompt: 'Tap the center candle of the valid 5-candle Swing Low (lower than 2 bars left AND 2 bars right).',
    correctIndex: 5,
    explanation:
      'Candle #6 drops to 96.4 — strictly lower than #4 & #5 on the left and #7 & #8 on the right, making it a textbook protected Swing Low.',
    candles: [
      { time: 1, open: 108, high: 109.2, low: 105.6, close: 106.0 },
      { time: 2, open: 106, high: 107.0, low: 103.5, close: 104.0 },
      { time: 3, open: 104, high: 105.2, low: 101.8, close: 102.4 },
      { time: 4, open: 102.4, high: 103.4, low: 100.2, close: 100.8 },
      { time: 5, open: 100.8, high: 101.6, low: 98.8, close: 99.4 },
      { time: 6, open: 99.4, high: 101.4, low: 96.4, close: 100.6 },
      { time: 7, open: 100.6, high: 103.8, low: 99.8, close: 103.2 },
      { time: 8, open: 103.2, high: 106.2, low: 102.4, close: 105.6 },
      { time: 9, open: 105.6, high: 108.0, low: 104.8, close: 107.4 },
    ],
  },
];

export const CH03_QUIZ: QuizQuestion[] = [
  {
    id: 'c3q1',
    prompt: 'In a 5-candle fractal rule (lookback = 2), when is a Swing High actually confirmed?',
    options: [
      'Immediately as soon as price makes a higher tick',
      'Only after 2 candles to its right finish lower than its High',
      'Only when the candle is colored red',
    ],
    correctIndex: 1,
    explanation:
      'Swing detection is never instant — you need the confirming right-hand candles to close without taking out the peak. That lag keeps your mapping objective.',
  },
  {
    id: 'c3q2',
    prompt: 'What happens when you lower the fractal lookback from 4 bars to 1 bar on the same chart?',
    options: [
      'You see far fewer swings — only the biggest weekly extremes',
      'You see many more minor internal swings (more detail, more noise)',
      'Historical swings stop lagging and confirm instantaneously on the current tick',
    ],
    correctIndex: 1,
    explanation:
      'A 3-candle rule (lookback = 1) captures every tiny wiggle, great for internal flow but noisy for overall trend bias. Higher lookbacks isolate major structural pivots.',
  },
  {
    id: 'c3q3',
    prompt: 'Which feature best distinguishes an Impulsive Leg from a Corrective Pullback?',
    options: [
      'Pullbacks always move faster with zero overlapping candles',
      'Impulses cover more distance in fewer bars with larger bodies and lower overlap',
      'They look completely identical on every chart',
    ],
    correctIndex: 1,
    explanation:
      'Institutional urgency shows up as velocity — large directional bodies covering price fast with low overlap. Pullbacks typically take longer and overlap heavily.',
  },
  {
    id: 'c3q4',
    prompt: 'Price is printing equal-sized green and red candles bouncing sideways between two obvious horizontal boundaries. Which market phase is this?',
    options: ['Trending', 'Ranging / Consolidating', 'Strong bullish displacement'],
    correctIndex: 1,
    explanation:
      'A clean range builds resting liquidity above the range high and below the range low — avoid trading the middle and watch the edges.',
  },
  {
    id: 'c3q5',
    prompt: 'What is the smartest decision during a choppy, low-quality market full of overlapping wicks and zero clean swings?',
    options: [
      'Widen stops and trade both directions inside the middle of the chop',
      'Lower your swing lookback to 1 bar so every minor wiggle counts as a setup',
      'Recognize poor structure and stay patient / flat until displacement returns',
    ],
    correctIndex: 2,
    explanation:
      'Cash is a position. Filtering out choppy environments immediately eliminates a huge share of avoidable losing trades.',
  },
];
