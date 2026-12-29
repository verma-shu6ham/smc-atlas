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
        'NSE India (Mon–Fri, no DST): Pre-open 09:00–09:15 IST · Equity continuous 09:15–15:30 IST · Closing Auction (CAS 2.0, eff. Dec 7, 2026 · NSE/FAOP/77356) 15:30–15:40 IST (random close 15:38–15:40). Equity F&O trades to 15:45 IST; expiring index contracts stop at 15:30 IST and settle on the 15:00–15:30 IST VWAP.',
        'London Killzone (winter 12:30–15:30 IST / 07:00–10:00 UTC): Frequently sweeps one edge of Asia’s range and sparks the day’s expansion.',
        'New York Killzone (winter 17:30–21:30 IST / 12:00–16:00 UTC): Peak global volume overlap — 08:30 ET US releases (CPI/NFP) land at 18:00 IST (EDT) or 19:00 IST (EST).',
      ],
    },
    {
      number: '02',
      heading: 'Daylight Saving Time (DST) & Dead Hours',
      body: [
        'India (IST) never observes DST, whereas London (GMT/BST) and New York (EST/EDT) shift clocks by 1 hour each spring and autumn. Canonical ICT killzones are anchored in New York ET (London 02:00–05:00 ET, NY AM 07:00–10:00 ET FX / 08:30–11:30 ET indices), so IST timings shift 1 hour earlier in summer — with 1–3 week mismatches in March and Oct/Nov.',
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
