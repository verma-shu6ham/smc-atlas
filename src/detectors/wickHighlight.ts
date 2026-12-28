import type { SmcDetector, OverlayPrimitive } from '../types/detector';
import { analyzeCandle } from '../lib/candleMath';

/**
 * Chapter 1 Detector Plugin: Rejection Wick Highlighter
 * Flags candles whose dominant upper or lower wick exceeds the chosen threshold
 * of the candle's total High-to-Low range. Pure function — zero UI dependencies.
 */
export const rejectionWickDetector: SmcDetector = {
  id: 'ch01-rejection-wicks',
  chapter: 1,
  label: 'Rejection Wicks',
  shortHint: 'Highlights candles where buyers or sellers rejected a price extreme via a long wick.',
  available: true,
  paramSchema: [
    {
      key: 'minWickPct',
      label: 'Minimum Wick %',
      type: 'number',
      min: 45,
      max: 80,
      step: 5,
      unit: '%',
      default: 65,
    },
    {
      key: 'showBothSides',
      label: 'Side filter',
      type: 'select',
      options: [
        { value: 'both', label: 'Upper & Lower' },
        { value: 'upper', label: 'Upper Only (Seller)' },
        { value: 'lower', label: 'Lower Only (Buyer)' },
      ],
      default: 'both',
    },
  ],
  defaultParams: {
    minWickPct: 65,
    showBothSides: 'both',
  },
  detect(candles, params) {
    const threshold = Number(params.minWickPct ?? 60);
    const side = String(params.showBothSides ?? 'both');
    const out: OverlayPrimitive[] = [];

    for (let i = 0; i < candles.length; i++) {
      const c = candles[i];
      if (c.high <= c.low) continue;
      const a = analyzeCandle(c);

      if ((side === 'both' || side === 'upper') && a.upperWickPct >= threshold && a.upperWickPct > a.lowerWickPct) {
        out.push({
          kind: 'marker',
          id: `rw-u-${c.time}`,
          time: c.time,
          price: c.high,
          position: 'above',
          label: `-${a.upperWickPct}%`,
          tone: 'bear',
        });
      } else if (
        (side === 'both' || side === 'lower') &&
        a.lowerWickPct >= threshold &&
        a.lowerWickPct > a.upperWickPct
      ) {
        out.push({
          kind: 'marker',
          id: `rw-l-${c.time}`,
          time: c.time,
          price: c.low,
          position: 'below',
          label: `+${a.lowerWickPct}%`,
          tone: 'bull',
        });
      }
    }

    return out;
  },
};
