import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH01_GUIDE: ChapterGuideContent = {
  readTime: '2 min read',
  bigIdea:
    'A candlestick is not a magic shape to memorize — it is simply a 4-price summary of a tug-of-war between buyers and sellers inside one fixed time window (1m, 15m, 1H, or 1D).',
  sections: [
    {
      number: '01',
      heading: 'What 4 Prices Does Every Candle Record?',
      body: [
        'Suppose you watch NIFTY or a stock between 9:15 AM and 9:30 AM (one 15-minute candle). Price might move up and down hundreds of times in those 15 minutes — but a candlestick compresses all of that into just four key numbers called OHLC:',
      ],
      bullets: [
        'Open (O): The very first price when the timer started.',
        'High (H): The highest price anyone traded during that window.',
        'Low (L): The lowest price anyone traded during that window.',
        'Close (C): The final price when the timer finished — the most important number because it shows who won the round.',
      ],
      analogy: {
        label: 'Everyday Analogy — A 15-Minute Cricket Over',
        text: 'Open is the score at ball 1. High and Low are the best and worst moments during the over. Close is the final score after ball 6. Color (green or red) only tells you whether Close finished above or below Open — nothing more.',
      },
    },
    {
      number: '02',
      heading: 'Body vs. Wick: Conviction vs. Rejection',
      body: [
        'The thick colored rectangle between Open and Close is the Body. It shows where price actually stayed and accepted value. The thin vertical lines sticking out of the top and bottom are Wicks (shadows). They show prices the market visited — and then refused to stay at.',
        'This is why smart traders pay more attention to Close Location (where the candle finishes inside its High-to-Low range) than just whether the candle is green or red:',
      ],
      bullets: [
        'Long Body (75%+ of the candle): One side dominated almost the whole time without letting price pull back. In SMC, this strong push is called Displacement.',
        'Long Upper Wick (60%+): Buyers tried pushing higher, but sellers stepped in hard and forced price back down before the close.',
        'Long Lower Wick (60%+): Sellers pushed price down, but buyers absorbed everything and lifted price back near the top.',
        'Tiny Body + Long Wicks (Doji): A fierce fight ending in a draw — pause and wait for the next clue.',
      ],
      analogy: {
        label: 'Concrete Example — Why Green Can Still Be Bearish',
        text: 'Imagine a stock opens at ₹100, spikes to ₹112, dips to ₹98, and closes at ₹101. Technically it is green (₹101 > ₹100). But 11 of the 14 rupees of range is upper wick — buyers tried ₹112 and got slapped right back down to ₹101.',
      },
    },
    {
      number: '03',
      heading: 'One Big Candle Hides Smaller Candles Inside',
      body: [
        'Charts are like Russian nesting dolls. One 1-Hour (1H) candle is literally built from four 15-minute (15m) candles. Its Open is the 1st bar’s Open, its High is the highest peak across all four bars, its Low is the lowest dip across all four bars, and its Close is the 4th bar’s Close.',
        'That means two identical 1H candles can hide completely different stories inside — one might be quiet sideways chop while another hides a sharp breakout trap (fakeout) that trapped early traders.',
      ],
    },
  ],
  glossary: [
    {
      term: 'OHLC',
      meaning: 'Open, High, Low, Close — the four prices that build every single candlestick.',
      example: 'Example: O 100 · H 112 · L 98 · C 101',
    },
    {
      term: 'Range',
      meaning: 'Total vertical height of the candle from its absolute Low to its High.',
      example: 'Range = High − Low (e.g., 112 − 98 = 14)',
    },
    {
      term: 'Body % / Wick %',
      meaning: 'How much of the total candle height belongs to the Body vs. Upper or Lower Wick.',
      example: '75%+ body = strong drive · 60%+ wick = sharp rejection',
    },
    {
      term: 'Close Location',
      meaning: 'Where Close sits inside the Range from 0% (bottom Low) to 100% (top High).',
      example: 'Near 90% = strong buyer close · Near 10% = strong seller close',
    },
    {
      term: 'Displacement',
      meaning: 'A fast, full-bodied candle move showing strong, urgent institutional conviction.',
      example: 'Opposite of slow, tiny overlapping candles',
    },
    {
      term: 'HTF / LTF',
      meaning: 'Higher Timeframe (e.g. 1H, 4H, Daily) vs. Lower Timeframe (e.g. 15m, 5m, 1m).',
      example: 'You read overall bias on HTF and inspect details inside LTF',
    },
  ],
  smcBridge: {
    heading: 'Why You Need Chapter 1 Later in SMC',
    points: [
      'A Liquidity Sweep (Part III) almost always leaves a long rejection wick closing back inside the previous level.',
      'A valid Order Block or Fair Value Gap (Part IV) only matters when backed by a strong full-bodied Displacement candle.',
      'Dropping from 1H → 15m (or 4H → 15m) is the exact habit behind Top-Down Multi-Timeframe Analysis (Part V).',
    ],
  },
};
