import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH24_GUIDE: ChapterGuideContent = {
  readTime: '4 min read',
  bigIdea:
    'Patterns tell you where to look. Risk math decides whether you survive long enough for your edge to actually play out.',
  sections: [
    {
      number: '01',
      heading: 'Why Winning Trades ≠ Making Money (Expectancy)',
      body: [
        'Most beginners chase the highest Win Rate possible — thinking a 75% win rate must automatically beat a 40% win rate. That assumption destroys accounts.',
        'What actually pays you over 50–100 trades is Expectancy (in R-multiples, where 1R = the exact amount you risk per trade):',
      ],
      bullets: [
        'Expectancy (R) = (Win% × Avg Win R) − (Loss% × 1R) − Fee Drag (R)',
        '75% Win Rate at 0.3R reward = +0.225R − 0.25R = −0.025R per trade (slowly bleeds out!).',
        '40% Win Rate at 3.0R reward = +1.20R − 0.60R = +0.60R per trade (even after modest fees, powerfully profitable!).',
      ],
      analogy: {
        label: 'Real-World Analogy — The Cricket Batsman',
        text: 'A batsman who plays safe singles (0.3R) on 3 balls and gets bowled out losing 1 wicket has a worse strike rate than one who leaves bad balls, takes calculated losses, and hits clean boundaries (3R) when the right ball arrives.',
      },
    },
    {
      number: '02',
      heading: 'Drawdown Recovery Is Brutally Asymmetric',
      body: [
        'When your account drops, every next percentage point needs a BIGGER percentage gain just to get back to zero:',
        'At 5% risk per trade, a completely normal 10-loss streak leaves you down ~40% (needing +67% just to break even!). At 0.5%–1% fixed risk, the exact same 10-loss streak is a calm −5% to −9.6% dent you can easily recover from.',
      ],
      bullets: [
        '−10% drawdown → need +11% gain to recover',
        '−25% drawdown → need +33% gain to recover',
        '−50% drawdown → need +100% gain to recover (double your remaining money!)',
      ],
    },
    {
      number: '03',
      heading: 'Fixed Fractional Risk & Honest Fee Drag',
      body: [
        'Never pick a "random lot size" or double up after a loss. Choose a fixed % of your account (e.g., 0.5% or 1.0%) and solve for position size from your Stop-Loss distance:',
        'Position Qty = (Account × Risk%) ÷ |Entry − StopLoss|. Tighter stops require MORE units, which means spread + fees take a MUCH bigger bite out of 1R! Always check Fee Drag before hitting buy.',
      ],
      analogy: {
        label: 'Why Beginners Blow Up on 1-Minute Charts',
        text: 'A 10 bps round-trip spread/fee barely hurts a wide 2% swing stop (0.05R drag). On a razor-thin 0.15% scalp stop, that exact same fee eats 0.67R BEFORE price even moves a tick!',
      },
    },
  ],
  glossary: [
    {
      term: '1R (Risk Unit)',
      meaning: 'The exact money amount you agree to lose if price hits your Stop-Loss (e.g., 1% of ₹1,00,000 = ₹1,000 = 1R).',
      example: 'A +3R win makes ₹3,000; a −1R loss loses ₹1,000.',
    },
    {
      term: 'Expectancy',
      meaning: 'Your average net R profit (or loss) per trade over a large sample after fees and slippage.',
      example: 'Positive expectancy (+0.25R) means 40 trades average +10R total.',
    },
    {
      term: 'Drawdown (DD)',
      meaning: 'The deepest peak-to-valley drop in account equity during a losing streak.',
      example: 'A −20% DD drops a $10,000 account to $8,000.',
    },
    {
      term: 'Fee Drag (R)',
      meaning: 'Round-trip commission + spread + slippage divided by your stop-loss distance.',
      example: 'Tighter stops magnify fee drag in R.',
    },
  ],
  smcBridge: {
    heading: 'How This Connects Directly to SMC',
    points: [
      'A textbook Liquidity Sweep + CHoCH fails plenty of times in Choppy Range or news spikes — survival comes from capping every attempt at 0.5%–1% risk.',
      'In Blind Replay Mode (Chart Sandbox), your fee bps are automatically subtracted from every trade so you see honest net R instead of fantasy paper profits.',
    ],
  },
};
