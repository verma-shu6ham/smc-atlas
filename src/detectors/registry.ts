import type { SmcDetector } from '../types/detector';
import { rejectionWickDetector } from './wickHighlight';
import { swingsDetector } from './swings';
import { bosDetector, chochDetector } from './structure';
import { eqhlDetector, sweepsDetector } from './liquidity';
import { displacementDetector, fvgDetector, orderBlockDetector } from './pois';

export const DETECTOR_REGISTRY: SmcDetector[] = [
  rejectionWickDetector,
  swingsDetector,
  bosDetector,
  chochDetector,
  eqhlDetector,
  sweepsDetector,
  displacementDetector,
  fvgDetector,
  orderBlockDetector,
];
