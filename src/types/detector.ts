import type { OHLCV } from './market';

export type OverlayTone = 'bull' | 'bear' | 'warn' | 'info';

export type OverlayPrimitive =
  | {
      kind: 'marker';
      id: string;
      time: number;
      price: number;
      position: 'above' | 'below';
      label: string;
      tone: OverlayTone;
    }
  | {
      kind: 'hline';
      id: string;
      fromTime: number;
      toTime: number;
      price: number;
      label: string;
      dashed?: boolean;
      tone: OverlayTone;
    }
  | {
      kind: 'zone';
      id: string;
      fromTime: number;
      toTime: number;
      top: number;
      bottom: number;
      label: string;
      midpoint?: boolean;
      tone: OverlayTone;
    };

export type ParamField =
  | {
      key: string;
      label: string;
      type: 'number';
      min: number;
      max: number;
      step: number;
      unit?: string;
      default: number;
    }
  | {
      key: string;
      label: string;
      type: 'select';
      options: { value: string; label: string }[];
      default: string;
    }
  | {
      key: string;
      label: string;
      type: 'boolean';
      default: boolean;
    };

export interface SmcDetector {
  id: string;
  chapter: number;
  label: string;
  shortHint: string;
  available: boolean;
  paramSchema: ParamField[];
  defaultParams: Record<string, number | string | boolean>;
  detect: (candles: OHLCV[], params: Record<string, number | string | boolean>) => OverlayPrimitive[];
}
