import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH20_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'A textbook 15m CHoCH directly into a strong 4H impulse trend is usually just a temporary pullback getting crushed. Always zoom out before picking a direction.',
  sections: [
    {
      number: '01',
      heading: 'The 3-Timeframe Triplet Rule',
      body: ['Jumping randomly across 8 timeframes creates confusion. Pick ONE clean triplet matching your schedule:'],
      bullets: [
        'Swing: Daily (Bias) → 4H (POI) → 1H (Execution)',
        'Intraday: 4H (Bias) → 15m (POI) → 5m/1m (Execution)',
        'Fast Crypto / Index: 1H (Bias) → 15m (Setup) → 5m (Trigger)',
      ],
    },
    {
      number: '02',
      heading: 'Zero-Leak MTF Replay Habit',
      body: [
        'When practicing Historical Replay on two screens, a classic bug hides inside charting apps: showing the COMPLETED 4H candle while replaying the 15m bar inside hour #1 — leaking the future!',
        'SMC Atlas’s MTF Peek aggregates HTF bars strictly from the ALREADY-REVEALED LTF candles, keeping the rightmost HTF candle live & incomplete just like real trading.',
      ],
    },
  ],
  glossary: [
    { term: 'HTF Bias', meaning: 'Overall directional control & nearest opposing liquidity draw on the higher chart (4H / 1H).' },
    { term: 'Alignment', meaning: 'Trading in the same direction as the HTF leg after an internal pullback sweeps liquidity.' },
    { term: 'HTF Conflict', meaning: 'When LTF prints a counter-trend CHoCH while HTF is still strongly pushing the opposite way.' },
  ],
  smcBridge: {
    heading: 'Try MTF Peek in Chart Sandbox',
    points: [
      'Click "MTF Peek" inside Chart Sandbox (e.g., on 15m → 1H or 1H → 4H) and turn ON the optional "Check HTF First" gate during Replay.',
    ],
  },
};
