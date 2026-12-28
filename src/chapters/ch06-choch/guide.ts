import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH06_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'A Change of Character (CHoCH, also called MSS) is the FIRST break in the OPPOSITE direction of the current trend — an early warning that control may be switching from buyers to sellers (or vice versa).',
  sections: [
    {
      number: '01',
      heading: 'BOS vs. CHoCH in One Sentence',
      body: [
        'In an uptrend: breaking ABOVE the last High = BOS (trend continues). Breaking BELOW the Higher Low that created that High = CHoCH (first sign the trend may be breaking!).',
        'In a downtrend: breaking BELOW the last Low = BOS (continuation). Breaking ABOVE the Lower High that pushed price down = CHoCH (early bullish shift warning!).',
      ],
      analogy: {
        label: 'Everyday Analogy — A Traffic Light Turning Yellow',
        text: 'A CHoCH is NOT a guaranteed full U-turn — it is a yellow light warning you to stop blindly buying dips because sellers just broke the buyers’ last defending floor.',
      },
    },
    {
      number: '02',
      heading: 'The #1 Beginner Trap: CHoCH vs. Deep Pullback',
      body: [
        'Just because price breaks one tiny minor low inside a rally does NOT always mean the major trend is dead! Often, price sweeps a shallow low just to collect stop-losses (Chapter 2!), dips into a better discount price, and then rockets higher again.',
      ],
      bullets: [
        'True Reversal CHoCH: Usually happens after price taps a major Higher-Timeframe level or sweeps a high, breaks the key swing with a strong Body Close + Displacement, and then fails to reclaim the prior high.',
        'Deep Pullback Trap: Tiny wick break or slow overlapping drift without strong follow-through — while the larger trend remains intact.',
      ],
    },
  ],
  glossary: [
    { term: 'CHoCH / MSS', meaning: 'Change of Character / Market Structure Shift — the first counter-trend break warning of a potential reversal.', example: 'Same core concept; SMC calls it CHoCH, ICT calls it MSS' },
    { term: 'Counter-Trend Break', meaning: 'Breaking against the dominant trend (e.g., losing a Higher Low inside an uptrend).', example: 'Signals the defending side just lost its grip' },
    { term: 'Re-Entry vs. Reversal', meaning: 'After a CHoCH, price often pulls back to retest the break zone — smart traders watch for confirmation rather than chasing.', example: 'One CHoCH = alert · CHoCH + follow-up BOS = confirmed new trend' },
  ],
  smcBridge: {
    heading: 'Why You Need Chapter 6 Later in SMC',
    points: [
      'A classic SMC Confirmation Entry (Part VI) waits for: Liquidity Sweep → LTF CHoCH with Displacement → pullback into FVG/OB.',
      'Combining Ch. 5 BOS + Ch. 6 CHoCH in the Chart Sandbox lets you see full trend lifecycles on any real symbol.',
    ],
  },
};
