import type { OHLCV } from '../types/market';
import type { OverlayPrimitive, SmcDetector } from '../types/detector';

export interface SwingPoint {
  index: number;
  time: number;
  price: number;
  kind: 'high' | 'low';
  label: string;
}

/**
 * Pure fractal swing detector.
 * Candle i is a Swing High when its High is strictly > all `lookback` bars on the left
 * and >= all `lookback` bars on the right (avoids duplicate adjacent equal markers).
 */
export function findSwings(
  candles: OHLCV[],
  lookback: number,
  labelStyle: 'simple' | 'structure' = 'simple'
): SwingPoint[] {
  const n = Math.max(1, Math.min(6, Math.round(lookback)));
  const out: SwingPoint[] = [];
  let lastHigh: number | null = null;
  let lastLow: number | null = null;

  for (let i = n; i < candles.length - n; i++) {
    const c = candles[i];
    let isHigh = true;
    let isLow = true;

    for (let j = i - n; j < i; j++) {
      if (candles[j].high >= c.high) isHigh = false;
      if (candles[j].low <= c.low) isLow = false;
    }
    for (let j = i + 1; j <= i + n; j++) {
      if (candles[j].high > c.high) isHigh = false;
      if (candles[j].low < c.low) isLow = false;
    }

    if (isHigh) {
      let label = 'SH';
      if (labelStyle === 'structure') {
        label = lastHigh === null ? 'SH' : c.high > lastHigh ? 'HH' : 'LH';
      }
      lastHigh = c.high;
      out.push({ index: i, time: c.time, price: c.high, kind: 'high', label });
    }

    if (isLow) {
      let label = 'SL';
      if (labelStyle === 'structure') {
        label = lastLow === null ? 'SL' : c.low > lastLow ? 'HL' : 'LL';
      }
      lastLow = c.low;
      out.push({ index: i, time: c.time, price: c.low, kind: 'low', label });
    }
  }

  return out;
}

/**
 * Chapter 3 Detector Plugin: Fractal Swing Highs & Lows
 * Pure function — attaches directly onto any symbol & timeframe in Chart Sandbox.
 */
export const swingsDetector: SmcDetector = {
  id: 'ch03-swings',
  chapter: 3,
  label: 'Swing Highs & Lows',
  shortHint: 'Objective fractal peaks & troughs — adjust lookback to filter noise vs. major structure.',
  available: true,
  paramSchema: [
    {
      key: 'lookback',
      label: 'Fractal Lookback (each side)',
      type: 'number',
      min: 1,
      max: 4,
      step: 1,
      unit: ' bars',
      default: 2,
    },
    {
      key: 'labelStyle',
      label: 'Label mode',
      type: 'select',
      options: [
        { value: 'simple', label: 'SH / SL (Swings)' },
        { value: 'structure', label: 'HH / HL / LH / LL (Preview)' },
      ],
      default: 'simple',
    },
    {
      key: 'showLag',
      label: 'Show confirmation lag bars',
      type: 'boolean',
      default: false,
    },
  ],
  defaultParams: {
    lookback: 2,
    labelStyle: 'simple',
    showLag: false,
  },
  detect(candles, params): OverlayPrimitive[] {
    const lookback = Number(params.lookback ?? 2);
    const labelStyle = String(params.labelStyle ?? 'simple') === 'structure' ? 'structure' : 'simple';
    const showLag = Boolean(params.showLag ?? false);
    const swings = findSwings(candles, lookback, labelStyle);
    const out: OverlayPrimitive[] = [];

    for (const s of swings) {
      const tone =
        labelStyle === 'structure'
          ? s.label === 'HH' || s.label === 'HL'
            ? 'bull'
            : s.label === 'LH' || s.label === 'LL'
            ? 'bear'
            : 'warn'
          : s.kind === 'high'
          ? 'bear'
          : 'bull';

      out.push({
        kind: 'marker',
        id: `sw-${s.kind}-${s.time}`,
        time: s.time,
        price: s.price,
        position: s.kind === 'high' ? 'above' : 'below',
        label: s.label,
        tone,
      });

      if (showLag && s.index + lookback < candles.length) {
        const confirmBar = candles[s.index + lookback];
        out.push({
          kind: 'hline',
          id: `sw-lag-${s.kind}-${s.time}`,
          fromTime: s.time,
          toTime: confirmBar.time,
          price: s.price,
          label: `+${lookback}b`,
          dashed: true,
          tone: 'info',
        });
      }
    }

    return out;
  },
};
