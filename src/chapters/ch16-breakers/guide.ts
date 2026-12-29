import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH16_GUIDE: ChapterGuideContent = {
  readTime: '4 min read',
  bigIdea:
    'When a clean Order Block fails and price blasts through it, that exact zone often flips roles — turning old support into resistance (or vice versa). The clue separating a Breaker from a Mitigation Block is whether liquidity was swept first.',
  sections: [
    {
      number: '01',
      heading: 'Breaker Block vs. Mitigation Block (One Simple Test)',
      body: [
        'Both patterns start with a failed Order Block where price breaks through the zone and flips market structure (CHoCH/BOS in the opposite direction). Ask ONE question about the high/low right before the break:',
      ],
      bullets: [
        'Breaker Block: Price SWEPT a prior swing high/low FIRST (taking stops), THEN violently broke through the OB. Trapped traders exiting at breakeven amplify the retest rejection.',
        'Mitigation Block: Price FAILED to reach/sweep the prior swing extreme (lower high or higher low), THEN broke the OB. Fewer trapped breakout traders, still a valid S/R flip concept.',
      ],
      analogy: {
        label: 'Real-World Analogy — Trapped Shoppers at a Sale',
        text: 'A Breaker catches a crowd rushing into a fake breakout right before the doors slam shut. When price returns to their entry price (the failed OB), desperate losers sell to "just get out even" — adding fuel to the reversal.',
      },
    },
    {
      number: '02',
      heading: 'Honesty Check: Do NOT Collect Extra Labels',
      body: [
        'Traditional price action simply calls this "support turned resistance" (or "resistance turned support"). Calling it a Breaker does NOT magically double its win rate!',
        'Use Breakers only as occasional confluence when structure, HTF bias, and risk-to-reward already agree — never force a failed zone label onto messy chop after a loss.',
      ],
    },
  ],
  glossary: [
    { term: 'Breaker Block', meaning: 'A failed Order Block preceded by a liquidity sweep of a prior swing extreme before structure broke.' },
    { term: 'Mitigation Block', meaning: 'A failed Order Block where price printed a failure swing (no sweep) before breaking structure.' },
    { term: 'Role Reversal (S/R Flip)', meaning: 'Broken demand acting as supply (or broken supply acting as demand) on a retest.' },
  ],
  smcBridge: {
    heading: 'How This Connects to Ch. 15 Order Blocks',
    points: [
      'In Chart Sandbox, turn ON Ch. 15 · Order Blocks in Honest Mode — those amber broken xOB boxes show you real failed zones where you can watch whether price rejects them on a retest or chops straight through!',
    ],
  },
};
