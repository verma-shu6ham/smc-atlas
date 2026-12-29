import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH21_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'Power of 3 (AMD) turns an entire Daily candle into a 3-act story: Accumulation (quiet box) → Manipulation (fake breakout / Judas Swing) → Distribution (the real directional expansion into the close).',
  sections: [
    {
      number: '01',
      heading: 'How a Daily Candle Builds Live',
      body: [
        'Instead of treating one 1D green candle as a solid block, zoom inside it on the 15m chart (matching classic global sessions):',
      ],
      bullets: [
        '1. Accumulation (Open / Asia): Sideways box building orders above and below the day’s open.',
        '2. Manipulation (Judas Swing / London): Quick fake dip BELOW the Open on bullish days (or spike ABOVE on bearish days) sweeping resting stops.',
        '3. Distribution (NY Expansion → Close): Real directional push opposite the Judas Swing, building the body into the close.',
        'Bullish = OLHC (Open → Low Judas → High → Close) · Bearish = OHLC (Open → High Judas → Low → Close).',
      ],
      analogy: {
        label: 'Real-World Analogy — The Spring-Loaded Jump',
        text: 'Before jumping high off the ground, you crouch downward first. The Judas Swing is that crouch — clearing weak hands before the real expansion.',
      },
    },
    {
      number: '02',
      heading: 'Honest Reminder: Not Every Day Prints Clean AMD',
      body: [
        'Strong trend days sometimes open and rocket straight upward with zero Manipulation wick (no Judas Swing). Choppy news days whip in both directions and close flat as a Doji. Treat AMD as a mental checklist — NEVER a guarantee!',
      ],
    },
  ],
  glossary: [
    { term: 'AMD / Power of 3', meaning: 'Accumulation → Manipulation → Distribution cycle inside a daily or weekly candle.' },
    { term: 'OLHC / OHLC', meaning: 'Bullish day sequence (Open-Low-High-Close) vs. bearish day sequence (Open-High-Low-Close).' },
    { term: 'Judas Swing', meaning: 'Early deceptive push opposite the true day’s direction to sweep resting orders.' },
    { term: 'Daily Open Line', meaning: 'Session anchor price: 00:00 NY ET for ICT FX/indices, 00:00 UTC for 24/7 crypto, or 09:15 IST for NSE cash.' },
  ],
  smcBridge: {
    heading: 'Next: Turn Context Into Execution Rules (Part VI)',
    points: [
      'You now have structure, liquidity, POIs, sessions, news, MTF, and daily AMD context. Chapters 22–26 lock down ONE entry model, invalidation/SL/TP math, position sizing, honest backtesting, and baseline testing.',
    ],
  },
};
