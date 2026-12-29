import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH18_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'The exact same setup behaves very differently during London/NY volume than during dead midnight hours. Context = WHERE on price + WHEN on the clock.',
  sections: [
    {
      number: '01',
      heading: 'How the 24-Hour Global Session Clock Flows (IST)',
      body: [
        'Institutional volume arrives in predictable waves around global bank desks (shown directly in Indian Standard Time = UTC+5:30):',
      ],
      bullets: [
        'Asia Session (05:30–12:30 IST / 00:00–07:00 UTC): Often quieter range-building — leaves clean overnight highs & lows.',
        'NSE Cash Market (09:15–15:30 IST, Mon–Fri): Opening drive (09:15–10:15 IST), calmer midday chop (12:00–13:30 IST), closing push (14:30–15:30 IST).',
        'London Killzone (12:30–15:30 IST / 07:00–10:00 UTC): Frequently sweeps one edge of Asia’s range and sparks the day’s real expansion.',
        'New York Killzone (17:30–21:30 IST / 12:00–16:00 UTC): Highest crypto/FX/Gold liquidity overlap — clean continuations or reversals.',
      ],
    },
    {
      number: '02',
      heading: 'Dead Hours & Overtrading',
      body: [
        'Late afternoon lull between London close and NY, or thin weekend crypto order books, produce fake wicks and wide spreads. Filtering OUT dead hours is one of the cheapest expectancy upgrades available.',
      ],
    },
  ],
  glossary: [
    { term: 'Killzone', meaning: 'Peak institutional open windows (London & New York) where volume and follow-through surge.' },
    { term: 'Asian Range', meaning: 'The quieter overnight consolidation whose high and low often act as BSL/SSL targets at London open.' },
    { term: 'Midday Chop (NSE)', meaning: 'Lower-volume sideways window common around 12:00–13:30 IST between opening drive and closing hour.' },
  ],
  smcBridge: {
    heading: 'Turn Session Shading ON in Chart Sandbox',
    points: [
      'Click "LDN/NY" or "NSE IST" right inside the Chart Sandbox toolbar and switch timestamps to IST to watch real session breaks live!',
    ],
  },
};
