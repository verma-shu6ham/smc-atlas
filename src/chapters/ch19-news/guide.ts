import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH19_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'Major news releases (CPI, NFP, FOMC, RBI policy, Budget, Earnings) do not respect clean technical boxes — spreads explode, stops gap past your price, and both highs and lows often whip violently in seconds.',
  sections: [
    {
      number: '01',
      heading: 'What Actually Happens During Red-Folder News',
      body: [
        'In the seconds before a major release, market makers pull passive Limit orders out of the book to protect themselves. Suddenly order-book depth collapses (remember Ch. 02!):',
      ],
      bullets: [
        'Spread expands 3×–10× instantly, triggering tight stops far away from price.',
        'Stop-Loss orders gap fill at the worse market open price (just like our realistic SL gap-fill engine in v0.7.1!).',
        'Classic "two-way whip": spike up clears BSL, slams down clears SSL, THEN moves cleanly 15–30 minutes later.',
      ],
    },
    {
      number: '02',
      heading: 'Simple News Survival Protocol',
      body: [
        'Check your economic calendar before starting every session. For beginners, one rule protects months of gains: stay flat 15 minutes before through 15–30 minutes after red-folder news — wait for real post-news displacement and structure to settle.',
      ],
    },
  ],
  glossary: [
    { term: 'Red-Folder Event', meaning: 'High-impact scheduled macro release (CPI, FOMC, NFP, RBI rate decision, Budget) capable of huge volatility.' },
    { term: 'Spread Expansion', meaning: 'Sudden widening of Bid/Ask gap when market makers pull liquidity around news.' },
    { term: 'Slippage / Gap Fill', meaning: 'Getting filled at a much worse price than your Stop-Loss when price jumps straight past it.' },
  ],
  smcBridge: {
    heading: 'Pair With High-Vol Whip Regime in Sandbox',
    points: [
      'Click "Whip" inside Chart Sandbox Blind Replay to feel how erratic news-like candles shred tight stops even on textbook sweeps.',
    ],
  },
};
