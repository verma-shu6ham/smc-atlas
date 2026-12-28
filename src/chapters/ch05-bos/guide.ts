import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH05_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'A Break of Structure (BOS) happens when price pushes PAST a prior swing high in an uptrend (or prior swing low in a downtrend) — proving the existing trend is still alive and in control.',
  sections: [
    {
      number: '01',
      heading: 'What Makes a BOS Valid?',
      body: [
        'In a bullish trend, price creates a Higher High, pulls back to make a Higher Low, and then drives UP through the previous Higher High. That push through the old ceiling is a Bullish BOS — trend continuation confirmed!',
        'In a bearish trend, driving DOWN below the previous Lower Low is a Bearish BOS. Simply touching the level is not a break; price must actually clear it.',
      ],
    },
    {
      number: '02',
      heading: 'The Big Debate: Body Close vs. Wick Break',
      body: [
        'Every trader hits this exact question: if a candle wick pokes ₹1 above the old high and closes back BELOW it, does that count as a valid BOS?',
      ],
      bullets: [
        'Body Close Rule (Stricter / Recommended): A candle must CLOSE its real body beyond the old swing. Filters out fakeout spikes and liquidity sweeps!',
        'Wick Break Rule (Aggressive): Even a single spike past the level counts. Reacts earlier, but gets tricked constantly by stop-hunt wicks.',
      ],
      analogy: {
        label: 'Everyday Analogy — Crossing a Finish Line',
        text: 'A wick break is leaning your fingertips past a door and pulling straight back inside — you never truly moved in. A body close is walking both feet inside and shutting the door behind you (acceptance).',
      },
    },
    {
      number: '03',
      heading: 'Strong BOS vs. Weak Drift',
      body: [
        'Remember Chapter 1’s Displacement rule! A BOS made by a big, full-bodied candle that keeps accelerating away shows genuine conviction. A BOS that barely closes 1 tick past the line on tiny overlapping bars often snaps right back as a trap.',
      ],
    },
  ],
  glossary: [
    { term: 'BOS', meaning: 'Break of Structure — price breaks a swing in the SAME direction as the existing trend.', example: 'Uptrend breaking above prior HH = Bullish BOS' },
    { term: 'Body Close', meaning: 'The thick candle rectangle actually finishes beyond the broken swing level.', example: 'Reduces false breakouts compared to wicks' },
    { term: 'Wick Break', meaning: 'Only the thin shadow poked past the level while Close stayed back inside.', example: 'Often turns out to be a Liquidity Sweep instead!' },
    { term: 'Follow-Through', meaning: 'Price continuing smoothly after the break instead of reversing back immediately.', example: 'Proof of real institutional participation' },
  ],
  smcBridge: {
    heading: 'Why You Need Chapter 5 Later in SMC',
    points: [
      'A BOS automatically tells you where the NEW protected swing sits (Chapter 8) and which pullback zone to watch next.',
      'Only Order Blocks and FVGs (Part IV) that CAUSED a clean BOS deserve your attention — the rest are usually noise.',
      'Toggle Ch. 5 · Break of Structure ON in the Chart Sandbox and flip between Body Close and Wick Break on BTC or NIFTY!',
    ],
  },
};
