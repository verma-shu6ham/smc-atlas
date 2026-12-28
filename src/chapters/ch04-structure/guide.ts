import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH04_GUIDE: ChapterGuideContent = {
  readTime: '2 min read',
  bigIdea:
    'Market structure is just connecting the dots between your Chapter 3 Swing Highs and Swing Lows. Whether peaks and valleys climb, fall, or stay flat tells you immediately who controls the chart.',
  sections: [
    {
      number: '01',
      heading: 'The Three Simple Structure Maps',
      body: [
        'Once your swings are marked using one consistent fractal rule, label every new peak relative to the previous peak, and every new valley relative to the previous valley:',
      ],
      bullets: [
        'Bullish (Uptrend): Higher Highs (HH) + Higher Lows (HL). Buyers keep pushing to new ceilings while refusing to let dips drop below prior floors.',
        'Bearish (Downtrend): Lower Highs (LH) + Lower Lows (LL). Sellers keep printing lower floors while capping every bounce below the last ceiling.',
        'Sideways (Range): Roughly equal highs and lows bouncing horizontally — neither side has won control yet.',
      ],
      analogy: {
        label: 'Everyday Analogy — A Climber vs. Going Downstairs',
        text: 'Climbing a hill, each resting step (HL) sits higher than the last, and each peak (HH) reaches higher ground. Walking downstairs, both landings (LH) and bottoms (LL) sit lower than before.',
      },
    },
    {
      number: '02',
      heading: 'Rule #1: Never Skip Inconvenient Candles',
      body: [
        'Beginners constantly curve-fit charts by ignoring small dips that spoil their favorite trendline or erasing a swing because "it looked ugly." Pick ONE objective rule (like 5-bar fractal) and map every single swing honestly.',
        'When a trend starts getting exhausted, you spot it early: highs barely beat the previous high, pullbacks become steeper and deeper, and eventually a low fails to hold — warning you to tighten risk before a reversal strikes.',
      ],
    },
  ],
  glossary: [
    { term: 'HH / HL', meaning: 'Higher High and Higher Low — the signature of an uptrend.', example: 'Peak ₹112 → Dip ₹104 → Peak ₹120 → Dip ₹110' },
    { term: 'LH / LL', meaning: 'Lower High and Lower Low — the signature of a downtrend.', example: 'Drop ₹95 → Bounce ₹103 → Drop ₹88 → Bounce ₹96' },
    { term: 'Sideways Structure', meaning: 'Repeated highs and lows near the same horizontal band.', example: 'No clean trend — edges build stops for Part III' },
    { term: 'Trend Exhaustion', meaning: 'Shrinking pushes and deeper pullbacks signaling buyers or sellers are running out of fuel.', example: 'Watch closely before chasing late breakouts' },
  ],
  smcBridge: {
    heading: 'Why You Need Chapter 4 Later in SMC',
    points: [
      'Before searching for ANY entry, SMC asks one simple question: "What is the current structure?"',
      'In Chapters 5–6, your HH/HL and LH/LL labels tell you whether a break is a continuation (BOS) or a reversal warning (CHoCH).',
    ],
  },
};
