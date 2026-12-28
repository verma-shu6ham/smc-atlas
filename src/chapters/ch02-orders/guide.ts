import type { ChapterGuideContent } from '../../components/lesson/ChapterGuide';

export const CH02_GUIDE: ChapterGuideContent = {
  readTime: '3 min read',
  bigIdea:
    'Price does not move because “more people bought than sold.” Every trade needs one buyer and one seller. Price moves only when urgent Market orders consume resting Limit orders faster than new ones show up.',
  sections: [
    {
      number: '01',
      heading: 'The Two Sides of a Market (Street Stall Analogy)',
      body: [
        'Imagine you walk into a mobile market to buy a phone. Shopkeepers put price tags on their desks saying “I will sell for ₹10,100” or “₹10,200.” Buyers shout “I’m willing to pay ₹10,000 if anyone agrees.”',
        'A stock, Forex, Gold, or Crypto exchange works the exact same way — it simply lists everyone’s waiting price tags inside a live table called the Order Book:',
      ],
      bullets: [
        'Asks (red, top half): Sellers waiting patiently to sell at a fixed price or higher.',
        'Bids (green, bottom half): Buyers waiting patiently to buy at a fixed price or lower.',
        'Spread: The small gap between the highest Bid (best buyer) and lowest Ask (best seller).',
      ],
      analogy: {
        label: 'Why Every Trade Has Equal Buyers and Sellers',
        text: 'If you buy 10 shares, someone else MUST sell you those exact 10 shares — otherwise no trade happens. So when price shoots up, it means urgent buyers agreed to pay the sellers’ higher Ask tags right now.',
      },
    },
    {
      number: '02',
      heading: 'The 3 Order Types You Actually Need to Understand',
      body: [
        'Once you know the Order Book holds waiting tags, the three order types become effortless:',
      ],
      bullets: [
        'Limit Order (“I will wait for my price”): You place a tag in the Order Book (say, Buy at ₹99.5). You add liquidity and never pay worse than your price — though price might never come down to fill you.',
        'Market Order (“Give it to me right now!”): You skip waiting and instantly grab the best waiting tag on the opposite side. If your order is big, you eat through multiple price tags — pushing price up or down.',
        'Stop / Stop-Loss Order (“Emergency exit button”): It sleeps until price touches a trigger level — and the instant price touches it, it turns into a Market Order demanding immediate execution!',
      ],
      analogy: {
        label: 'What Causes Slippage?',
        text: 'Suppose 30 units are for sale at ₹100.2, and the next seller asks ₹100.6. If you smash “Market Buy 50,” you buy 30 at ₹100.2 and the remaining 20 at ₹100.6. Your average price is worse than ₹100.2 — that gap is Slippage.',
      },
    },
    {
      number: '03',
      heading: 'The Secret Connection Between Stop-Losses & Liquidity Sweeps',
      body: [
        'This single insight unlocks half of Smart Money Concepts. Suppose hundreds of traders buy NIFTY or BTC near ₹100 and tuck their Stop-Loss just beneath an obvious low at ₹98.',
        'Remember: closing a Buy trade requires SELLING. So a huge pile of Long Stop-Losses sitting at ₹98 is actually a giant pile of sleeping Market SELL orders!',
        'When price dips to ₹98, those stop-losses wake up simultaneously and fire downward — temporarily dumping price to ₹96 in a fast wick. A large institution that wanted to BUY huge size without chasing price up can park a massive resting Limit BUY below ₹98 and happily absorb all those forced sellers at a discount. Once the pool dries up, price snaps right back up.',
      ],
    },
  ],
  glossary: [
    {
      term: 'Bid / Ask',
      meaning: 'Bid = highest price buyers are waiting to pay. Ask = lowest price sellers are waiting to accept.',
      example: 'Bid ₹100.1 / Ask ₹100.2 → Spread is ₹0.10',
    },
    {
      term: 'Spread',
      meaning: 'The tiny gap between Bid and Ask. Tight in liquid markets, wide during news or dead hours.',
      example: 'You pay the spread as an instant cost when entering a market order',
    },
    {
      term: 'Lots / Size',
      meaning: 'Just the quantity (number of contracts or units) you want to buy or sell.',
      example: 'Larger size consumes more waiting orders and moves price further',
    },
    {
      term: 'Slippage',
      meaning: 'Getting filled at a worse average price than the top screen price because your order ran through multiple levels.',
      example: 'Very common in thin books or during stop cascades',
    },
    {
      term: 'Liquidity (Absorbs)',
      meaning: 'How many waiting orders sit ready at a level. “Absorbs” means a big Limit order silently fills against all incoming Market orders.',
      example: 'Deep book = smooth fills · Thin book = wild spikes',
    },
    {
      term: 'SSL / BSL',
      meaning: 'SSL (Sell-Side Liquidity) = cluster of Long Stop-Losses resting below lows. BSL (Buy-Side Liquidity) = cluster of Short Stop-Losses resting above highs.',
      example: 'We map these exact pools deeply in Part III (Chapters 9–12)',
    },
  ],
  smcBridge: {
    heading: 'Why You Need Chapter 2 Later in SMC',
    points: [
      'A big player cannot just click “Market Buy ₹500 crore” — slippage would ruin their entry price. They need a pool of forced sellers (SSL) to fill cheaply.',
      'Now you know WHY wick spikes occur at obvious highs and lows (Ch. 12 Sweeps) instead of thinking charts move randomly.',
      'You also know why SMC avoids illiquid penny stocks and dead hours — thin books widen spreads and fake out candle structures.',
    ],
  },
};
