import type { SmcDetector } from '../types/detector';
import { rejectionWickDetector } from './wickHighlight';
import { swingsDetector } from './swings';
import { bosDetector, chochDetector } from './structure';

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
  swingsDetector,
  bosDetector,
  chochDetector,
  planned('ch10-eqhl', 10, 'Equal Highs / Lows', 'Unlocks in Phase 4 (Chapter 10) for BSL/SSL liquidity pools.'),
  planned('ch12-sweeps', 12, 'Liquidity Sweeps', 'Unlocks in Phase 4 (Chapter 12) distinguishing sweeps from breaks.'),
  planned('ch14-fvg', 14, 'Fair Value Gaps', 'Unlocks in Phase 5 (Chapter 14) with 50% midpoint & IFVG view.'),
  planned('ch15-ob', 15, 'Order Blocks', 'Unlocks in Phase 5 (Chapter 15) filtered by displacement.'),
];
