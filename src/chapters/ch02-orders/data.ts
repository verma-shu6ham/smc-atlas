import type { QuizQuestion } from '../../types/curriculum';

export interface BookLevel {
  price: number;
  size: number;
}

export function createOrderBook(depth: 'deep' | 'thin'): { asks: BookLevel[]; bids: BookLevel[] } {
  if (depth === 'deep') {
    return {
      asks: [
        { price: 100.8, size: 70 },
        { price: 100.6, size: 55 },
        { price: 100.4, size: 45 },
        { price: 100.2, size: 35 },
      ],
      bids: [
        { price: 100.1, size: 38 },
        { price: 99.9, size: 48 },
        { price: 99.7, size: 60 },
        { price: 99.5, size: 75 },
      ],
    };
  }
  return {
    asks: [
      { price: 101.6, size: 22 },
      { price: 101.2, size: 18 },
      { price: 100.9, size: 15 },
      { price: 100.5, size: 12 },
    ],
    bids: [
      { price: 99.8, size: 12 },
      { price: 99.4, size: 14 },
      { price: 99.0, size: 20 },
      { price: 98.5, size: 26 },
    ],
  };
}

export const CH02_QUIZ: QuizQuestion[] = [
  {
    id: 'c2q1',
    prompt: 'You enter a Long trade at 100 and place your Stop-Loss at 97. When price hits 97, what order actually fires into the market?',
    options: [
      'A passive Limit Buy order sitting at 97',
      'A Market Sell order demanding immediate execution',
      'A Limit Sell order waiting above 100',
      'The exchange simply cancels your position with zero counterparty',
    ],
    correctIndex: 1,
    explanation:
      'Closing a long requires selling. Once price touches your stop price (97), a standard stop-loss converts into a Market Sell order — consuming bids and pushing price further down.',
  },
  {
    id: 'c2q2',
    prompt: 'Why does a large Market Buy order experience more slippage in a thin market (like off-hours or low-volume altcoins)?',
    options: [
      'Because there are fewer resting Ask limit orders at each price level, so the buy sweeps higher prices to fill',
      'Because Limit orders always chase price upward',
      'Because slippage only happens on selling',
    ],
    correctIndex: 0,
    explanation:
      'When order book depth is shallow, a large aggressive order wipes out the best Ask and keeps matching at progressively worse prices until the full size is filled.',
  },
  {
    id: 'c2q3',
    prompt: 'Which order type provides liquidity (sits passively in the book waiting to be filled)?',
    options: ['Market order', 'Triggered stop-loss order', 'Limit order', 'Breakout stop-entry order'],
    correctIndex: 2,
    explanation:
      'Limit orders rest at a chosen price and absorb aggressive market orders — that is how big players accumulate large positions without blasting price away from themselves.',
  },
  {
    id: 'c2q4',
    prompt: 'Every completed trade on a candlestick chart requires:',
    options: [
      'More buyers than sellers',
      'An exact matched quantity — one buyer for every seller',
      'Only institutional volume',
    ],
    correctIndex: 1,
    explanation:
      'A trade only prints when one side buys and another side sells the exact same size. Price rises because aggressive *buyers* lift higher Ask offers, not because "more shares were bought than sold."',
  },
  {
    id: 'c2q5',
    prompt: 'What is the most honest way to think about "Smart Money" in SMC?',
    options: [
      'A single secret group moving every candle to target your personal account',
      'A live peek directly inside central bank order books',
      'A framework describing how large liquidity-seeking participants operate around clustered resting orders',
    ],
    correctIndex: 2,
    explanation:
      'Large funds need deep opposing volume to fill positions without huge slippage. Clustered stops and breakout orders naturally provide that liquidity — candles let us read probabilities, not guarantees.',
  },
];
