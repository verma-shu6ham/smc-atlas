import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH13_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'A sweep wick alone is only a question. Displacement — sudden, full-bodied expansion leaving almost no overlap — is the market’s real answer.',
  sections: [
    {
      number: '01',
      heading: 'What Separates Real Conviction from Slow Drift',
      body: [
        'After price takes out a liquidity pool (BSL or SSL), watch HOW price leaves the level. If it drifts sideways in tiny overlapping candles, nobody aggressive stepped in.',
        'Displacement looks unmistakably urgent: large directional bodies (often 65%–90% of the candle range), expansion size well above the recent 14-bar average (1.5×–2.5×), and minimal back-and-forth overlap.',
      ],
      bullets: [
        'Body % ≥ 65% — one side closed decisively near the extreme.',
        'Range ≥ 1.5× average recent bar — sudden surge of participation.',
        'Often breaks a minor structure level (CHoCH/BOS) AND leaves a Fair Value Gap behind.',
      ],
      analogy: {
        label: 'Real-World Analogy — Walking vs. Sprinting Away',
        text: 'If a wrestler gets touched and slowly shuffles backward, they aren’t threatened. If they explode away across the ring in one stride, real force just hit them.',
      },
    },
    {
      number: '02',
      heading: 'Why Sweeps Without Displacement Fail So Often',
      body: [
        'Many beginners blindly buy every lower wick under support. When that wick is followed by weak, choppy green dojis hugging the low, sellers are still absorbing — and the very next candle often breaks lower.',
        'Waiting for displacement costs a few points of entry price, yet saves you from catching dozens of falling knives.',
      ],
    },
  ],
  glossary: [
    { term: 'Displacement', meaning: 'Energetic, full-bodied candle(s) moving sharply in one direction with minimal overlap.', example: '1.5×+ average range with ≥65% body.' },
    { term: 'Range Ratio', meaning: 'Current candle range (High − Low) divided by the average range of the prior 14 candles.', example: '2.0× = twice as large as a typical recent bar.' },
    { term: 'Drift / Churn', meaning: 'Small, overlapping candles crawling sideways after a sweep — weak conviction.' },
  ],
  smcBridge: {
    heading: 'How Displacement Unlocks Ch. 14 & Ch. 15',
    points: [
      'No displacement = no trustworthy Fair Value Gap (Ch. 14) and no valid Order Block (Ch. 15).',
      'Toggle Ch. 13 · Displacement Candles in Chart Sandbox to see how rare true conviction bars are inside Choppy Range.',
    ],
  },
};
