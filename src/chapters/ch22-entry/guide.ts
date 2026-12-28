import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH22_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'There is no magic "best" entry model — only two honest trade-offs: Risk Entries get filled more often at tighter prices, while Confirmation Entries skip falling knives at the cost of missed moves.',
  sections: [
    {
      number: '01',
      heading: 'Model A: Risk Entry (Direct Limit at POI)',
      body: [
        'Place a Limit order directly at the edge or 50% CE of a fresh HTF FVG/OB with your Stop-Loss tucked beyond the zone. Simple, mechanical, zero hesitation — and you catch violent touch-and-go bounces.',
        'The downside? If the market decides to slice straight through that zone with zero reaction, you eat a clean −1R loss.',
      ],
    },
    {
      number: '02',
      heading: 'Model B: Confirmation Entry (Sweep → CHoCH → FVG)',
      body: [
        'Wait for price to TAP the HTF POI first, sweep minor liquidity, print a genuine LTF CHoCH with displacement, and enter on the retrace.',
        'You dodge a lot of sliced zones — yet strong reversals often leave you behind without pulling back, and constant switching between Model A & B ruins backtest samples.',
      ],
    },
  ],
  glossary: [
    { term: 'Risk Entry', meaning: 'Limit order placed directly at a POI without waiting for LTF reversal confirmation.' },
    { term: 'Confirmation Entry', meaning: 'Waiting for POI tap + LTF displacement/CHoCH before risking capital.' },
    { term: 'Model Drift', meaning: 'Switching entry styles after every loss so you never accumulate a clean 50-trade sample.' },
  ],
  smcBridge: {
    heading: 'Pick ONE Model for 30 Replay Trades',
    points: [
      'Use the Setup Tag selector in Blind Replay (Chart Sandbox) to stick strictly to one entry model for an entire 30-trade block.',
    ],
  },
};
