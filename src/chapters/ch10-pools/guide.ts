import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH10_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'The cleaner and more “obvious” a level looks to millions of retail traders on a chart, the bigger the pile of stop-losses hiding right behind it.',
  sections: [
    {
      number: '01',
      heading: 'The 5 Biggest Liquidity Magnets on Any Chart',
      body: [
        'Instead of guessing where orders sit, scan every chart in this exact checklist order:',
      ],
      bullets: [
        'Equal Highs (EQH) / Equal Lows (EQL): Classic “double tops” and “double bottoms.” Textbooks scream “sell resistance / buy support,” so huge stop clusters stack neatly right beyond them.',
        'Previous Day / Week / Month High & Low (PDH/PDL, PWH/PWL, PMH/PML): Every swing trader, hedge fund, and news algo watches yesterday’s and last week’s extremes.',
        'Session Highs & Lows (Asia / London / NY): Quiet Asian range highs and lows frequently get swept right at London or New York open.',
        'Trendline Liquidity: Three or more tidy diagonal touches invite retail traders to tuck stops right behind the sloping line — creating a staircase of fuel.',
        'Major Swing Highs & Lows: Clean unvisited structural peaks and valleys from Part II.',
      ],
    },
    {
      number: '02',
      heading: 'Internal vs. External Range Liquidity (IRL vs. ERL)',
      body: [
        'Once you draw a dealing range between your active Swing Low and Swing High (Part II), liquidity lives in just two neighborhoods:',
      ],
      bullets: [
        'External Range Liquidity (ERL): Stops sitting OUTSIDE the major Swing High or Swing Low.',
        'Internal Range Liquidity (IRL): Smaller highs/lows and price imbalances (FVGs — Part IV!) sitting INSIDE the range.',
      ],
      analogy: {
        label: 'The Pendulum Habit of Price',
        text: 'Markets often cycle back and forth like a pendulum: sweep ERL outside the range → pull back to tap IRL inside → drive out toward the opposite ERL edge.',
      },
    },
  ],
  glossary: [
    { term: 'EQH / EQL', meaning: 'Equal Highs / Equal Lows — two or more swings touching nearly the same price.', example: 'Stronger magnet than a single random wick' },
    { term: 'PDH / PDL', meaning: 'Previous Day High and Previous Day Low — watched universally on Forex, Gold, Crypto & NIFTY.', example: 'Check PDH/PDL before every morning session' },
    { term: 'PWH / PWL', meaning: 'Previous Week High and Low (PMH/PML for Previous Month).', example: 'High-timeframe institutional targets' },
    { term: 'IRL / ERL', meaning: 'Internal Range Liquidity (inside the swing leg) vs. External Range Liquidity (beyond the main Swing High/Low).', example: 'Used together for entries (IRL) and targets (ERL)' },
  ],
  smcBridge: {
    heading: 'Why You Need Chapter 10 Later in SMC',
    points: [
      'Your Take-Profit targets (Part VI) become logical once you aim at opposing EQH/EQL or PDH/PDL pools instead of arbitrary numbers.',
      'Open Chart Sandbox → turn ON Ch. 10 · Equal Highs / Lows (EQH/EQL) to see automatic yellow dashed stop-pool pairs on BTC or NIFTY!',
    ],
  },
};
