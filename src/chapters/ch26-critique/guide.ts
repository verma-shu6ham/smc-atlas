import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH26_GUIDE: ChapterGuideContent = {
  readTime: '4 min read',
  bigIdea:
    'The hardest trap in SMC is thinking every chart pattern is magical because it looks effortless in hindsight. The true test is whether a mechanical rule beats a dumb breakout or random coin flip AFTER fees.',
  sections: [
    {
      number: '01',
      heading: 'The "Everything Is Liquidity" Excuse',
      body: [
        'If a long wins, "it swept SSL and displaced!" If the exact same setup loses, "oh, it actually needed to sweep the deeper low first!" That mindset makes learning impossible because nothing can ever falsify your rules.',
        'Fix: write down ONE rigid entry rule (e.g., Sweep + Body close back inside + 2R target + 6 bps fee) and grade BOTH wins and losses honestly.',
      ],
    },
    {
      number: '02',
      heading: 'Why Baselines Keep You Grounded',
      body: [
        'Run any trading concept side by side against two boring benchmarks:',
      ],
      bullets: [
        'Dumb Breakout: Buy when close > prior 20-bar high; sell when close < prior 20-bar low.',
        'Random Coin-Flip: Pick random Long/Short bars with the exact same Stop-Loss distance, R:R, and fees.',
        'On small samples (100–240 bars), randomness can easily beat SMC! Real edge only shows up across large multi-regime samples.',
      ],
    },
    {
      number: '03',
      heading: 'Your Minimalist 1-Page Playbook',
      body: [
        'Forget memorizing 20 ICT acronyms (Breaker/Mitigation/Unicorn/Silver Bullet). Masters run a single calm page:',
      ],
      bullets: [
        '1. Market & Session Window (e.g., BTC/USD on Coinbase 15m during LDN/NY KZ)',
        '2. HTF Bias Rule (1H / 4H aligned — stand aside in Choppy Range)',
        '3. ONE Setup Trigger + Structural Invalidation SL + Pre-set TP',
        '4. Risk Cap: 0.5%–1.0% per trade, stop trading after 2 consecutive losses in a day',
      ],
    },
  ],
  glossary: [
    { term: 'Survivorship Bias', meaning: 'Only remembering or screenshotting the setups that worked while forgetting the ones that broke.' },
    { term: 'Overfitting', meaning: 'Tweaking sliders endlessly until past data looks amazing — causing real-time performance to collapse.' },
    { term: 'Baseline Benchmark', meaning: 'A simple non-SMC rule (breakout or coin flip) tested with the exact same fees and R:R.' },
  ],
  smcBridge: {
    heading: 'You’ve Finished All 26 Chapters — The Honest Learning Loop',
    points: [
      'Parts I–VI now connect every concept from one raw candlestick (Ch. 01) to honest baseline testing (Ch. 26).',
      'For every 1 hour reading concepts or tweaking overlays, spend 1 hour taking Blind Replay decisions on real historical Coinbase charts across Ugly Chop, News Whips, and Trends.',
    ],
  },
};
