import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH15_GUIDE: ChapterGuideContent = {
  readTime: '4 min read',
  bigIdea:
    'Almost every red candle before a green candle gets falsely labeled an "Order Block." Filtering matters — and even strictly validated Order Blocks STILL fail often enough that stops are mandatory.',
  sections: [
    {
      number: '01',
      heading: 'What an Order Block Actually Represents',
      body: [
        'In plain language, an Order Block (OB) is the last opposing candle(s) directly before a sharp displacement push — representing the price area where aggressive orders flipped the auction.',
      ],
      bullets: [
        'Bullish OB (+OB): Last red candle (or consecutive red cluster) right before a strong bullish displacement leg.',
        'Bearish OB (−OB): Last green candle (or consecutive green cluster) right before a strong bearish displacement leg.',
        'Wick vs. Body & Mean Threshold (50%): Conservative boxes span full high-to-low; stricter traders track the body open-to-close and watch the 50% Mean Threshold for a decisive close through.',
      ],
    },
    {
      number: '02',
      heading: 'Why Most Random OBs Fail (The 3 Filters)',
      body: [
        'Most traders paint 15 boxes on every screen and wonder why price blasts through 12 of them. Before trusting an OB, check three strict rules:',
      ],
      bullets: [
        '1. Did the move sweep resting liquidity (BSL/SSL or IDM) first?',
        '2. Did it leave clean Displacement + a Fair Value Gap (FVG) right after?',
        '3. Is it still FRESH (unmitigated)? Once tested deeply, remaining orders weaken.',
      ],
    },
  ],
  glossary: [
    { term: 'OB (+OB / −OB)', meaning: 'Last opposing candle (or consecutive cluster) directly before a displacement move.' },
    { term: 'Mean Threshold (50%)', meaning: 'Midpoint of the Order Block body — closing past it weakens or invalidates the OB thesis.' },
    { term: 'Fresh / Unmitigated', meaning: 'An OB price has not revisited yet since displacement launched.' },
    { term: 'xOB (Failed)', meaning: 'An OB where a candle closed completely through its far boundary.' },
  ],
  smcBridge: {
    heading: 'Turn Honest Mode ON in Chart Sandbox',
    points: [
      'Toggle Ch. 15 · Order Blocks ON and flip "Require FVG confluence" ON vs OFF — note the detector tests raw pre-displacement opposing candles (it does not filter for a structure break), so you can honestly see broken xOB boxes!',
    ],
  },
};
