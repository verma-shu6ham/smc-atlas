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
        '2. Manipulation (Judas Swing / London): Quick fake dip BELOW the Open (on a bullish day) sweeping SSL and trapping early breakout shorts — creating the Daily lower wick!',
        '3. Distribution (NY Expansion → Close): Price reclaims the Open and drives strongly upward into opposing BSL — building the green body and closing near the high.',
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
    { term: 'Judas Swing', meaning: 'Early deceptive push opposite the true day’s direction to sweep resting orders.' },
    { term: 'Daily Open Line', meaning: 'Midnight/session open price used to tell whether price is temporarily discounted (below open) or extended.' },
  ],
  smcBridge: {
    heading: 'Next: Turn Context Into Execution Rules (Part VI)',
    points: [
      'You now have structure, liquidity, POIs, sessions, news, MTF, and daily AMD context. Chapters 22–26 lock down ONE entry model, invalidation/SL/TP math, position sizing, honest backtesting, and baseline testing.',
    ],
  },
};
