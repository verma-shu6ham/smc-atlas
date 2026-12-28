import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH25_GUIDE: ChapterGuideContent = {
  readTime: '4 min read',
  bigIdea:
    'Scrolling back over yesterday’s chart feels like easy money because your brain already sees the outcome. Honest backtesting means hiding the right side of the chart and tracking every trade AND every pass.',
  sections: [
    {
      number: '01',
      heading: 'Why 5–10 Winning Trades Mean Nothing',
      body: [
        'Flip a slightly unfair coin 10 times and you can easily get 7 heads by pure luck. Trading works the exact same way.',
        'If you judge a strategy after 8 Replay trades, you are measuring randomness — not edge. Treat your sample honestly:',
      ],
      bullets: [
        'Under 15 executed trades → Pure noise. Do not change rules or conclude profitability.',
        '15–29 executed trades → Early hint only. Keep tagging mistakes and regime context.',
        '30–49 executed trades → Pattern starts forming across trends and choppy ranges.',
        '50–100+ executed trades → Usable baseline to inspect Profit Factor, Expectancy, and weak setups.',
      ],
    },
    {
      number: '02',
      heading: 'Track Context — Not Just Win / Loss',
      body: [
        'The same BOS or Sweep setup behaves wildly differently in a Clean Trend vs. a Choppy Range, or during London/NY Killzones vs. dead hours.',
        'By tagging Setup, Symbol, Regime, and Session on every Blind Replay decision, your journal stops giving vague feelings and starts telling brutal truths like: "My sweeps net +1.4R in Clean Trend and −0.8R in Choppy Range."',
      ],
      analogy: {
        label: 'Why Logging "No Trade (Pass)" Counts',
        text: 'Skipping a messy range candle doesn’t show up as +2R — yet avoiding 15 low-quality −1R chop trades adds +15R directly to your survival curve. Disciplined passes are real skill.',
      },
    },
    {
      number: '03',
      heading: 'Profit Factor & Max Drawdown',
      body: [
        'Win rate hides how big your wins and losses are. Two honest metrics close that blind spot:',
      ],
      bullets: [
        'Profit Factor (PF) = Gross Winning R ÷ |Gross Losing R|. Below 1.0 = losing edge. 1.3–1.8 = realistic strong system after fees.',
        'Max Drawdown (R) = Deepest peak-to-trough drop on your cumulative R curve. If Max DD is −10R and you risk 1%, expect −10% real account pain.',
      ],
    },
  ],
  glossary: [
    {
      term: 'Hindsight Bias',
      meaning: 'Believing a setup was "obvious" after seeing candles that had not printed yet during live decision time.',
      example: 'Blind Replay hides right-side bars to eliminate hindsight cheating.',
    },
    {
      term: 'Profit Factor',
      meaning: 'Total gross net-R earned on winners divided by total net-R lost on losers.',
      example: '+18R winners / 12R losers = PF 1.50.',
    },
    {
      term: 'Max Drawdown (R)',
      meaning: 'Worst peak-to-valley drop in cumulative R-multiples across your logged sample.',
      example: 'Helps cap real account risk % comfortably.',
    },
    {
      term: 'Sample Size',
      meaning: 'Number of executed trades (excluding Pass logs) tested under ONE consistent rule.',
      example: 'Aim for 30–50+ per setup before trusting the numbers.',
    },
  ],
  smcBridge: {
    heading: 'How This Connects Directly to SMC Atlas',
    points: [
      'Every Blind Replay trade you execute in Chart Sandbox automatically lands here — including fees bps, Market Regime, and Session tags.',
      'Use Backup / Restore JSON to keep your honest trade journal safe across laptop & phone.',
    ],
  },
};
