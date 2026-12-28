import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH08_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'Not every high or low deserves equal respect. A level is STRONG (protected) when it actually achieved a Break of Structure. A level is WEAK (targeted) when it tried and failed to break structure.',
  sections: [
    {
      number: '01',
      heading: 'How to Tell Protected Levels Apart From Targets',
      body: [
        'In an uptrend, ask one simple question about every swing point you see:',
      ],
      bullets: [
        'Strong Low (Protected): The Higher Low that launched a rally strong enough to break ABOVE the previous High (achieved a Bullish BOS). Buyers proved real strength there — it should hold if the uptrend stays healthy.',
        'Weak High (Targeted): The new High created by that rally BEFORE it proves it can defeat the Strong Low. Because buyers are still in charge, that Weak High is a magnet likely to get broken again!',
        'Mirror for a Downtrend: A Strong High successfully drove price below the previous Low (Bearish BOS), making the resulting Weak Low a target likely to break.',
      ],
      analogy: {
        label: 'Everyday Analogy — Strong Defense vs. Open Goal',
        text: 'If a team scores a goal starting from their own defender (Strong Low), you trust that defender to hold the line. The opposing team’s cracked goalpost (Weak High) is the target you expect to break next.',
      },
    },
    {
      number: '02',
      heading: 'What Happens When a Strong Level Finally Breaks?',
      body: [
        'When price slices decisively THROUGH a Strong Low (with a body close), that is no ordinary dip — it tells you the buyers who launched the last major breakout just lost control! That is the exact moment a real CHoCH carries serious weight.',
      ],
    },
  ],
  glossary: [
    { term: 'Strong (Protected) Level', meaning: 'A swing low (in uptrend) or high (in downtrend) responsible for achieving a valid BOS.', example: 'Smart place to anchor invalidation / stop-loss logic later' },
    { term: 'Weak (Targeted) Level', meaning: 'A swing extreme that failed to break the opposing strong level — acts like a liquidity magnet.', example: 'Great realistic Take-Profit target in Part VI' },
    { term: 'Trading Range', meaning: 'The active battlefield between your current Strong Low and Weak High (or Strong High and Weak Low).', example: 'Prices in between = internal structure!' },
  ],
  extraRecap: {
    title: 'Part II Recap — The Complete Market Structure Skeleton',
    subtitle: 'Chapters 4 through 8 turn messy candles into one crystal-clear roadmap:',
    steps: [
      {
        label: 'Ch. 4 & 5 · Trend + BOS',
        detail: 'Connect SH/SL swings into HH/HL or LH/LL. Confirm continuations with a clean Body-Close BOS.',
      },
      {
        label: 'Ch. 6 & 7 · CHoCH + Layers',
        detail: 'Spot the first counter-trend warning (CHoCH) — and always check whether it is External (big boss) or just Internal (pullback wave).',
      },
      {
        label: 'Ch. 8 · Strong vs. Weak',
        detail: 'Anchor protection behind Strong levels (that caused a BOS) and aim targets at Weak levels waiting to run.',
      },
    ],
  },
  smcBridge: {
    heading: 'What Unlocks Next in Part III (Liquidity — The Fuel!)',
    points: [
      'Now that you know WHO controls structure (Part II), Part III shows WHERE stop-losses and pending orders sit (EQH/EQL, PDH/PDL, Sessions, Inducement, and Sweeps vs. Runs).',
      'Right now, open Chart Sandbox and combine Ch. 3 Swings + Ch. 5 BOS + Ch. 6 CHoCH on BTC or NIFTY!',
    ],
  },
};
