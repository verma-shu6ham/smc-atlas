import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH11_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'Inducement (IDM) is the very first minor pullback low or high placed right in front of a major entry zone — tempting impatient traders to jump in early so price can sweep their stops first.',
  sections: [
    {
      number: '01',
      heading: 'Why Does the First Pullback Keep Stopping You Out?',
      body: [
        'Imagine a strong uptrend just broke structure (Bullish BOS) and starts pulling back. An eager trader spots the very first tiny bounce (say, ₹112), assumes the pullback is over, buys right there, and tucks a stop at ₹111.',
        'Moments later, price slices right through ₹111 — stopping out all the early buyers (Inducement taken!) — taps the real deeper zone at ₹106, and THEN launches all the way to ₹125.',
      ],
      analogy: {
        label: 'Everyday Analogy — Bait Before the Real Catch',
        text: 'If a strong zone sits deep below at ₹106, impatient buyers at ₹112 leave fresh sell-stops right above ₹106. Sweeping that tiny ₹112 low fuels the exact rally that starts from ₹106.',
      },
    },
    {
      number: '02',
      heading: 'The Mechanical Discipline Rule',
      body: [
        'In rule-based SMC mapping, taking out the Inducement (IDM) does two jobs at once:',
      ],
      bullets: [
        'Confirms the Swing High (in an uptrend) or Swing Low (in a downtrend) is officially valid — preventing you from chasing an unfinished leg.',
        'Keeps you patient! Remember this simple habit: "No IDM swept yet? Then I AM the liquidity — wait."',
      ],
    },
  ],
  glossary: [
    { term: 'IDM (Inducement)', meaning: 'The first minor swing inside a leg sitting right in front of a deeper Order Block / FVG zone.', example: 'Classic early-buyer trap before the real move starts' },
    { term: 'Early-Entry Trap', meaning: 'Entering at the first shallow pause before resting stops have been cleared.', example: 'Usually results in getting tagged out right before price goes your way' },
    { term: 'Swept / Cleared', meaning: 'Price dipped beyond the IDM level, triggering those early stop-losses.', example: 'Signals fuel has been collected for the real reaction zone' },
  ],
  smcBridge: {
    heading: 'Why You Need Chapter 11 Later in SMC',
    points: [
      'Waiting for IDM to get swept cuts your losing "too-early" trades dramatically in Part IV (Order Blocks & FVGs).',
      'Whenever an Order Block fails unexpectedly, check afterward: was there an unswept IDM sitting directly above/below it?',
    ],
  },
};
