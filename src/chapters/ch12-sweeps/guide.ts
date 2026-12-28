import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH12_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'Not every push past a high or low is a fakeout! A Liquidity Sweep rejects back inside rapidly; a Liquidity Run closes outside with conviction and keeps expanding.',
  sections: [
    {
      number: '01',
      heading: 'Sweep vs. Run — Tell Them Apart in 3 Seconds',
      body: [
        'When price crosses a key high or low (EQH, PDH, Swing High/Low), watch ONLY the closing behavior and the next candle:',
      ],
      bullets: [
        'Liquidity Sweep (Grab / Stop Hunt): Sharp poke beyond the level → long rejection wick → candle CLOSES back inside the old range → ideally followed immediately by Displacement in the opposite direction.',
        'Liquidity Run (Genuine Breakout / Expansion): Big full-bodied candle closes decisively BEYOND the level → minimal pullback → subsequent candles build acceptance and keep expanding outward.',
      ],
      analogy: {
        label: 'Everyday Analogy — Dipping Your Toe vs. Diving In',
        text: 'A Sweep is tapping your toe into icy water and yanking it straight back out. A Run is jumping completely underwater and swimming across the pool.',
      },
    },
    {
      number: '02',
      heading: 'Context Decides Probability',
      body: [
        'A sweep WITH the Higher-Timeframe trend (e.g., sweeping an internal SSL low during a strong 4H uptrend) has far higher odds than fighting a roaring breakout against HTF momentum.',
      ],
      bullets: [
        'Live 4-Check Sweep Checklist: (1) Did price hit an obvious pool (EQH/PDH/Swing)? (2) Did the wick poke past? (3) Did the Body CLOSE back inside? (4) Did Displacement follow?',
      ],
    },
  ],
  glossary: [
    { term: 'Liquidity Sweep', meaning: 'Brief spike past a high/low triggering stops, closing back inside with a sharp rejection wick.', example: 'Signals reversal/rejection back into the range' },
    { term: 'Liquidity Run', meaning: 'Decisive full-body breakout closing outside the pool with follow-through continuation.', example: 'Do NOT blindly fade a Run — trend is expanding!' },
    { term: 'Acceptance', meaning: 'Price comfortably closing and trading multiple candles beyond a broken level.', example: 'Confirms a Run rather than a Sweep' },
  ],
  extraRecap: {
    title: 'Part III Recap — Liquidity Fuels Everything',
    subtitle: 'Combine Parts I + II + III and you already read charts deeper than 90% of beginners:',
    steps: [
      {
        label: 'Ch. 9 & 10 · Locate Pools',
        detail: 'Spot BSL above highs (EQH, PDH, session highs) and SSL below lows (EQL, PDL, trendlines).',
      },
      {
        label: 'Ch. 11 · Stay Patient (IDM)',
        detail: 'Resist early entries sitting in front of a deeper zone — wait for inducement to be swept first.',
      },
      {
        label: 'Ch. 12 · Sweep vs. Run',
        detail: 'Read the candle close! Wick rejection + close back inside = Sweep. Full body acceptance outside = Run.',
      },
    ],
  },
  smcBridge: {
    heading: 'What Unlocks Next in Part IV (Institutional Footprints — POIs!)',
    points: [
      'Now that you know Structure (Part II) + Liquidity (Part III), Part IV shows EXACTLY where to place your attention for entries: Displacement, Fair Value Gaps (FVG), Order Blocks (OB), Breakers, and Premium/Discount zones!',
      'Right now, open Chart Sandbox → turn ON Ch. 10 EQH/EQL + Ch. 12 Liquidity Sweeps on BTC or NIFTY!',
    ],
  },
};
