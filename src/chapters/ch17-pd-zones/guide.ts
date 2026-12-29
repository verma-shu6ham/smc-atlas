import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH17_GUIDE: ChapterGuideContent = {
  readTime: '4 min read',
  bigIdea:
    'In any dealing range between a major Swing Low and Swing High, the 50% midpoint separates expensive (Premium) from cheap (Discount). Buying high in Premium or shorting low in Discount quietly hurts your R:R.',
  sections: [
    {
      number: '01',
      heading: 'Drawing the Dealing Range (Zero Guessing)',
      body: [
        'Anchor your range ONLY from the active confirmed Swing Low to Swing High (using your objective Ch. 3 / Ch. 7 structure rules):',
      ],
      bullets: [
        'Above 50% (Equilibrium) = PREMIUM — historically better area to look for Shorts / taking profits on Longs.',
        'Below 50% (Equilibrium) = DISCOUNT — historically better area to look for Longs / taking profits on Shorts.',
        'OTE (Optimal Trade Entry) = 61.8%–78.6% Fibonacci retracement (rounded 62%–79%), sweet spot 70.5%. Bullish: High − r × (High − Low) · Bearish: Low + r × (High − Low).',
      ],
      analogy: {
        label: 'Real-World Analogy — Buying a Phone',
        text: 'If a phone trades between ₹40,000 and ₹60,000 (50% = ₹50,000), paying ₹58,000 hoping for ₹61,000 gives terrible risk-to-reward. Waiting for a pullback near ₹46,000 (Discount) gives far cleaner upside room.',
      },
    },
    {
      number: '02',
      heading: 'The One Catch: Runaway Trends',
      body: [
        'Sometimes a strong momentum leg pulls back only 25%–38% (staying in Premium during an uptrend) and rockets to new highs without ever visiting Discount or OTE.',
        'Accepting missed shallow pullbacks is part of staying disciplined — NEVER chase a buy right at the 95% ceiling out of FOMO.',
      ],
    },
  ],
  glossary: [
    { term: 'Dealing Range', meaning: 'The active swing leg between a valid major Swing Low and Swing High.' },
    { term: 'Equilibrium (50%)', meaning: 'The exact halfway price of the dealing range separating Premium from Discount.' },
    { term: 'Premium / Discount', meaning: 'Upper half (>50%, expensive) vs. lower half (<50%, cheap) of the current range.' },
    { term: 'OTE (61.8%–78.6%)', meaning: 'Optimal Trade Entry — deeper retracement zone (sweet spot 70.5%) often overlapping FVGs/OBs.' },
  ],
  smcBridge: {
    heading: 'Putting Parts I–IV Together Into One Story',
    points: [
      'Structure (Ch. 4–8) tells you direction → Liquidity (Ch. 9–12) shows fuel → PD Zone (Ch. 17) checks price value → Displacement + FVG/OB (Ch. 13–15) marks your POI!',
    ],
  },
};
