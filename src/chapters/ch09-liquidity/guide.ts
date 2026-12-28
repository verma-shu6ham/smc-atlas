import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH09_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'In SMC, “Liquidity” simply means a crowd of resting orders — mostly Stop-Losses and pending Breakout orders — sitting just above obvious highs and just below obvious lows.',
  sections: [
    {
      number: '01',
      heading: 'Why Orders Always Stack at the Same Two Places',
      body: [
        'Think about where almost every trader on Earth clicks when looking at a chart:',
      ],
      bullets: [
        'Above an obvious High (Buy-Side Liquidity / BSL): Two groups wait here — short sellers placing Stop-Losses (which fire Market BUY orders) AND breakout traders placing Buy Stop orders. Both groups BUY when price pokes above!',
        'Below an obvious Low (Sell-Side Liquidity / SSL): Long traders place Stop-Losses (Market SELL orders) AND breakdown traders place Sell Stop orders. Both groups SELL when price dips below!',
      ],
      analogy: {
        label: 'Everyday Analogy — Petrol Stations on a Highway',
        text: 'Large trucks cannot survive on tiny side-street fuel cans; they drive directly from one big highway fuel pump to the next. Large trading funds operate the same way — they move price from one big cluster of stops (BSL) to another (SSL) to fill massive orders cleanly.',
      },
    },
    {
      number: '02',
      heading: 'Connecting Back to Chapter 2',
      body: [
        'Remember what you saw in the Order Book Lab: if a giant fund wants to BUY ₹500 crore worth of contracts without pushing price far against itself, clicking “Market Buy” destroys its average entry price.',
        'Instead, it waits for price to dip below an obvious low (SSL) where thousands of panicked retail Stop-Losses turn into forced Market SELLS — giving the fund cheap, abundant counterparties to fill its giant Limit BUY orders!',
      ],
    },
  ],
  glossary: [
    { term: 'BSL', meaning: 'Buy-Side Liquidity — cluster of resting BUY orders (short stop-losses + breakout buys) stacked above highs.', example: 'Smart money uses BSL to fill large SELL positions' },
    { term: 'SSL', meaning: 'Sell-Side Liquidity — cluster of resting SELL orders (long stop-losses + breakdown sells) stacked below lows.', example: 'Smart money uses SSL to fill large BUY positions' },
    { term: 'Resting Orders', meaning: 'Orders already placed on the broker/exchange book waiting for price to touch their level.', example: 'Stop-losses, profit targets, and pending breakout stops' },
    { term: 'Draw on Liquidity', meaning: 'The nearest juicy BSL or SSL magnet price is likely heading toward next.', example: 'If SSL was just swept, price often draws up toward BSL' },
  ],
  smcBridge: {
    heading: 'Why You Need Chapter 9 Later in SMC',
    points: [
      'Before taking ANY trade, ask: "Am I buying right INTO a liquidity trap — or AFTER liquidity was already collected?"',
      'In Chapter 10, you learn every exact spot where BSL & SSL stack so visibly that institutions cannot ignore them.',
    ],
  },
};
