import type { SmcDetector } from '../types/detector';
import { rejectionWickDetector } from './wickHighlight';

const planned = (id: string, chapter: number, label: string, shortHint: string): SmcDetector => ({
  id,
  chapter,
  label,
  shortHint,
  available: false,
  paramSchema: [],
  defaultParams: {},
  detect: () => [],
});

export const DETECTOR_REGISTRY: SmcDetector[] = [
  rejectionWickDetector,
  planned('ch03-swings', 3, 'Swing Highs & Lows', 'Unlocks in Phase 2 (Chapter 3) with fractal lookback control.'),
  planned('ch05-bos', 5, 'Break of Structure', 'Unlocks in Phase 3 (Chapter 5) with body close vs. wick toggle.'),
  planned('ch06-choch', 6, 'Change of Character', 'Unlocks in Phase 3 (Chapter 6) to spot early trend shifts.'),
  planned('ch10-eqhl', 10, 'Equal Highs / Lows', 'Unlocks in Phase 4 (Chapter 10) for BSL/SSL liquidity pools.'),
  planned('ch12-sweeps', 12, 'Liquidity Sweeps', 'Unlocks in Phase 4 (Chapter 12) distinguishing sweeps from breaks.'),
  planned('ch14-fvg', 14, 'Fair Value Gaps', 'Unlocks in Phase 5 (Chapter 14) with 50% midpoint & IFVG view.'),
  planned('ch15-ob', 15, 'Order Blocks', 'Unlocks in Phase 5 (Chapter 15) filtered by displacement.'),
];
