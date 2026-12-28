import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH07_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'Price is fractal — meaning a single “pullback” on a big chart is actually its own mini downtrend inside a larger uptrend. Separating External (Swing) from Internal structure stops you from fighting the big wave.',
  sections: [
    {
      number: '01',
      heading: 'Two Clean Layers on Every Chart',
      body: [
        'If you try to mark every tiny wiggle at the same importance as major turning points, your chart turns into spaghetti. Think in just two clean layers:',
      ],
      bullets: [
        'External / Swing Structure (Big Boss): Major highs and lows (larger lookback or Higher Timeframe). Defines the real overall direction.',
        'Internal Structure (Inside Wiggles): Smaller swings bouncing BETWEEN one major Swing Low and Swing High (smaller lookback or Lower Timeframe).',
      ],
      analogy: {
        label: 'Everyday Analogy — Ocean Tide vs. Ripples',
        text: 'Even when the ocean tide is clearly rising (External Uptrend), individual small waves pull back slightly down the beach (Internal Downtrend). You never assume the ocean is emptying just because one ripple slid back.',
      },
    },
    {
      number: '02',
      heading: 'Why Beginners Keep Getting Stopped Out',
      body: [
        'Suppose the 4H (External) chart is in a powerful uptrend from ₹100 to ₹120, and starts pulling back to ₹110. A beginner zooms into 15m, sees tiny LH/LL bearish swings going from ₹120 → ₹114 → ₹111, panics, and sells short right into the giant 4H support!',
        'Seconds later, the 4H buyers return, the internal bearish CHoCH flips bullish again, and price blasts past ₹120 — stopping out the short seller right at the bottom of the pullback.',
      ],
    },
  ],
  glossary: [
    { term: 'External (Swing) Structure', meaning: 'The major turning points defining the primary trend direction.', example: 'Uses wider spacing / higher timeframe' },
    { term: 'Internal Structure', meaning: 'Smaller swings inside a single external leg or pullback.', example: 'Helps time when a pullback finishes and rejoins the main trend' },
    { term: 'Fractal', meaning: 'Same pattern repeating at every zoom level — big trends contain small trends inside them.', example: 'One 4H pullback = a full 15m mini-downtrend' },
    { term: 'Alignment', meaning: 'When Internal structure flips back into the SAME direction as External structure.', example: 'Highest-probability condition for continuation trades' },
  ],
  smcBridge: {
    heading: 'Why You Need Chapter 7 Later in SMC',
    points: [
      'Most "failed CHoCH" trades happen when traders confuse an internal pullback break with an external trend reversal.',
      'When External = Bullish and Internal finishes pulling back and flips Bullish too → both tides push together!',
    ],
  },
};
