import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH14_GUIDE: ChapterGuideContent = {
  readTime: '4 min read',
  bigIdea:
    'A Fair Value Gap (FVG) is a 3-candle price imbalance where price moved so fast in one direction that opposing orders never got a fair chance to match — leaving a visible pocket between Candle 1 and Candle 3.',
  sections: [
    {
      number: '01',
      heading: 'Exact 3-Candle Anatomy (Zero Guessing)',
      body: [
        'Skip fuzzy "looks like a gap" drawings. An objective FVG requires exactly three consecutive candles:',
      ],
      bullets: [
        'Bullish FVG (BISI — Buyside Imbalance, Sellside Inefficiency): Candle 3’s LOW sits strictly ABOVE Candle 1’s HIGH.',
        'Bearish FVG (SIBI — Sellside Imbalance, Buyside Inefficiency): Candle 3’s HIGH sits strictly BELOW Candle 1’s LOW.',
        'Consequent Encroachment (CE) = the exact 50% midpoint dashed line inside the gap.',
      ],
    },
    {
      number: '02',
      heading: 'The Honest Truth About Mitigation & Inversion (IFVG)',
      body: [
        'On hindsight screenshots, every FVG looks like a magic trampoline. On real live charts, PLENTY of FVGs get sliced straight through — especially when there is no HTF trend alignment or unswept inducement sits in front of them.',
        'In Chart Sandbox, the FVG detector deliberately leaves broken gaps visible as amber xFVG boxes ("honest mode") so your eye trains on BOTH reactions and failures.',
      ],
      analogy: {
        label: 'Real-World Analogy — Unfinished Paint on a Wall',
        text: 'When a painter sprints across a wall leaving a thin gap, they often step back to touch it up (mitigation). If someone breaks the wall straight through the other side, that support is now broken — becoming an Inversion FVG.',
      },
    },
  ],
  glossary: [
    { term: 'BISI', meaning: 'Bullish Fair Value Gap (Candle 3 Low > Candle 1 High).' },
    { term: 'SIBI', meaning: 'Bearish Fair Value Gap (Candle 3 High < Candle 1 Low).' },
    { term: 'CE (50%)', meaning: 'Consequent Encroachment — the exact midpoint of the FVG box.' },
    { term: 'xFVG (Invalidated)', meaning: 'A gap where price closed completely through the far edge — shown amber in Chart Sandbox.' },
    { term: 'IFVG (Inversion FVG)', meaning: 'An invalidated FVG that price later retests from the opposite side as flipped support/resistance.' },
  ],
  smcBridge: {
    heading: 'Try Honest Mode in Chart Sandbox',
    points: [
      'Toggle Ch. 14 · Fair Value Gaps ON with "Show failed FVGs" checked — count how many BISI/SIBI boxes actually hold vs. turn amber (xFVG).',
    ],
  },
};
