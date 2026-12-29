import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH23_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'Your Stop-Loss does not belong where the loss feels comfortable — it belongs at the exact price where your trade idea is proven WRONG, plus a small buffer for spread and wicks.',
  sections: [
    {
      number: '01',
      heading: 'Structural Invalidation vs. Tight Ego Stops',
      body: [
        'Beginners squeeze stops razor-tight inside a zone just to brag about "1:10 R:R." In real markets, normal spread and wick noise stop them out repeatedly before price launches straight to target.',
        'Place your Stop-Loss beyond the swing/zone that invalidates the thesis (and if that widens risk, simply reduce position quantity — NEVER skip the stop).',
      ],
    },
    {
      number: '02',
      heading: 'Realistic Targets (Liquidity Pools vs. Fixed 2R)',
      body: [
        'Two honest ways to target Take-Profit:',
      ],
      bullets: [
        'Fixed R (e.g., 2R): Dead simple for clean Replay stats and comparisons.',
        'Dynamic Liquidity Target: Place TP slightly BEFORE opposing EQH/EQL or PDH/PDL — never require an exact tick breakout at the ceiling.',
        'Bid/Ask Asymmetry (Shorts): Long stops trigger on the Bid, whereas Short stops trigger on the Ask — so wide spreads can stop out a Short even when a Bid-only chart candle never visually touches your SL line!',
      ],
    },
    {
      number: '03',
      heading: 'Partial Scaling & Blended R-Multiple Math',
      body: [
        'When you close a trade in pieces, calculate your true Net R as a weighted average minus fees: Net R = Σ(fractionᵢ × Rᵢ) − FeeR.',
      ],
      bullets: [
        'Example A (50% off at +1R, 50% off at +3R): (0.5 × 1) + (0.5 × 3) = +2.0R gross (minus FeeR).',
        'Example B (50% off at +1R, remainder stopped at Breakeven 0R): (0.5 × 1) + (0.5 × 0) = +0.5R gross (minus FeeR).',
        'Scaling early shrinks emotional stress, though it caps big trend runners — always log the blended R honestly.',
      ],
    },
  ],
  glossary: [
    { term: 'Invalidation', meaning: 'The exact structural high/low whose break proves your setup idea failed.' },
    { term: 'Spread Buffer', meaning: 'Extra breathing room beyond a wick so bid/ask spread (especially the Ask on Shorts) does not prematurely stop you.' },
    { term: 'Blended R-Multiple', meaning: 'Weighted average R across partial exits minus round-trip fee drag.' },
    { term: 'Liquidity Target', meaning: 'Opposing clean BSL/SSL pool used as a realistic exit destination.' },
  ],
  smcBridge: {
    heading: 'Pair With Chapter 24 Position Sizing',
    points: [
      'A wider, honest invalidation stop NEVER means risking more money — you shrink unit quantity so 1R stays constant (0.5%–1%).',
    ],
  },
};
