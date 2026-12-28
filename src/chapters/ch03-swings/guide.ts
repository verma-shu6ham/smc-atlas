import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH03_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'Markets never travel in a straight line — they breathe in zig-zag waves. Swings are simply the clear turning points (peaks and valleys) of those waves, measured with one strict rule so you never guess.',
  sections: [
    {
      number: '01',
      heading: 'Why Price Moves in Waves (Not Straight Lines)',
      body: [
        'Even in the strongest rally, early buyers eventually take partial profits, and new sellers test the highs. Price pauses and dips slightly — then fresh buyers step in and push higher again. That repeating push → pause → push cycle creates visible peaks (Swing Highs) and valleys (Swing Lows).',
      ],
      analogy: {
        label: 'Everyday Analogy — Climbing a Staircase',
        text: 'You climb 5 steps up (Impulse), pause 2 steps back to catch your breath (Pullback), then climb 5 more steps up. Without spotting the landing points (Swings), every candle looks like random noise.',
      },
    },
    {
      number: '02',
      heading: 'How to Spot a Valid Swing With Zero Guessing (Fractal Rule)',
      body: [
        'Beginners argue over which tiny wiggle counts as a “real” high or low. To fix that, SMC uses a clean rule called a Fractal (or Lookback Rule): a peak only counts as a Swing High if candles on BOTH its left and right stay lower than it.',
      ],
      bullets: [
        'Lookback = 1 (3-bar rule): 1 candle on the left + center peak + 1 candle on the right. Catches tiny wiggles — useful for detail, noisy for overall trend.',
        'Lookback = 2 (5-bar classic): 2 candles left + center + 2 candles right. The sweet spot for clean chart reading.',
        'Lookback = 3 or 4 (7–9 bar rule): Filters out small pauses and shows only the biggest major turning points.',
        'Important — Why there is “Lag”: You can only confirm a 5-bar Swing High AFTER the 2 candles to its right finish! That slight delay prevents marking false peaks that immediately get smashed upward.',
      ],
    },
    {
      number: '03',
      heading: 'Impulsive Legs vs. Corrective Pullbacks',
      body: [
        'Once swings are clear, look closely at the move connecting one swing to the next. Not all legs are equal:',
      ],
      bullets: [
        'Impulsive Leg (Real Intent): Moves quickly with big candle bodies and very little overlap between neighboring bars. Shows one side is urgently in control.',
        'Corrective Pullback (Rest / Profit-Taking): Moves slowly over more bars with smaller candles that heavily overlap each other (wicks and bodies bumping into the previous bar’s range).',
      ],
      analogy: {
        label: 'Speed & Overlap Rule of Thumb',
        text: 'Think of a car sprinting down an open highway (Impulse = fast, clean distance, little overlap) vs. creeping through traffic (Pullback = lots of bars, slow progress, heavy overlap).',
      },
    },
    {
      number: '04',
      heading: 'Before Trading Any Chart, Name the Market Phase',
      body: [
        'Every liquid chart spends its life in one of three states: Trending (clean pushes + shallow pullbacks), Ranging (bouncing between two clear walls), or Choppy (messy spikes everywhere with zero direction). Naming the phase first immediately stops you from forcing trades in bad conditions.',
      ],
    },
  ],
  glossary: [
    {
      term: 'SH / SL',
      meaning: 'Swing High (a clear peak) and Swing Low (a clear valley) confirmed by bars on both sides.',
      example: 'Skeleton points you connect to read trend direction',
    },
    {
      term: 'Fractal (Lookback)',
      meaning: 'How many bars on each side must stay lower (for a High) or higher (for a Low) to qualify a swing.',
      example: '2L + 1 + 2R means 2 bars left, 1 center, 2 bars right (5 bars total)',
    },
    {
      term: 'Lag',
      meaning: 'The wait (equal to the lookback bars) needed to confirm a turning point didn’t immediately keep running.',
      example: 'Lag = 2 means you know for sure 2 candles after the tip',
    },
    {
      term: 'Overlap %',
      meaning: 'How much neighboring candles share the same price space vertically.',
      example: 'Low overlap (~20%) = fast drive · High overlap (~70%) = slow pullback',
    },
    {
      term: 'HH / HL / LH / LL',
      meaning: 'Sneak peek of Part II: Higher High, Higher Low (uptrend) vs. Lower High, Lower Low (downtrend).',
      example: 'You compare each new SH/SL against the previous one of the same type',
    },
  ],
  extraRecap: {
    title: 'Part I Recap — How Chapters 1, 2 & 3 Fit Together',
    subtitle: 'Look how these three foundations already let you read any real chart honestly:',
    steps: [
      {
        label: 'Ch. 1 · Candles',
        detail: 'Spot who won each bar (full-bodied Displacement vs. long Rejection Wick) and remember big candles hide 15m/5m battles inside.',
      },
      {
        label: 'Ch. 2 · Orders & Stops',
        detail: 'Know that obvious highs and lows hold clusters of triggered Market Stop orders — fueling the sharp rejection wicks you saw in Ch. 1.',
      },
      {
        label: 'Ch. 3 · Swings & Waves',
        detail: 'Use an objective fractal rule to mark clean peaks/valleys, measure fast impulses vs. slow pullbacks, and skip choppy noise.',
      },
    ],
  },
  smcBridge: {
    heading: 'What Unlocks Next in Part II (Market Structure)',
    points: [
      'In Chapters 4–8, we connect your SH/SL swings into a complete uptrend/downtrend map (HH, HL, LH, LL).',
      'Then we define Break of Structure (BOS) for continuation and Change of Character (CHoCH) for early trend shifts.',
      'Try toggling Ch. 3 · Swing Highs & Lows ON in the Chart Sandbox — switch between Lookback 1 and 3 on BTC or NIFTY to feel the difference!',
    ],
  },
};
