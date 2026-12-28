import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CandlestickSeries,
  ColorType,
  LineSeries,
  LineStyle,
  createChart,
  createSeriesMarkers,
  type IChartApi,
  type ISeriesApi,
  type ISeriesMarkersPluginApi,
  type SeriesMarker,
  type Time,
  type UTCTimestamp,
} from 'lightweight-charts';
import type { OHLCV } from '../../types/market';
import type { OverlayPrimitive, OverlayTone } from '../../types/detector';
import type { SessionBand } from '../../lib/sessions';

interface Props {
  seriesKey: string;
  candles: OHLCV[];
  overlays: OverlayPrimitive[];
  sessionBands?: SessionBand[];
  decimals: number;
  theme: 'dark' | 'light';
  compact?: boolean;
  onHoverCandle?: (candle: OHLCV | null) => void;
}

interface ScreenSessionBand {
  id: string;
  x: number;
  w: number;
  label: string;
  kind: SessionBand['kind'];
}

interface ScreenZone {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  tone: OverlayTone;
  midY?: number;
}

interface ScreenLineLabel {
  id: string;
  x: number;
  y: number;
  label: string;
  tone: OverlayTone;
}

function getPalette(theme: 'dark' | 'light') {
  if (theme === 'light') {
    return {
      bg: '#FFFFFF',
      text: '#4A515D',
      grid: 'rgba(22, 25, 29, 0.06)',
      border: '#E1DDD3',
      crosshair: '#8D96A5',
      bull: '#0D8A60',
      bear: '#C73C3C',
      warn: '#B3780C',
      info: '#256AB0',
      bullFill: 'rgba(13, 138, 96, 0.14)',
      bearFill: 'rgba(199, 60, 60, 0.14)',
      warnFill: 'rgba(179, 120, 12, 0.14)',
      infoFill: 'rgba(37, 106, 176, 0.14)',
    };
  }
  return {
    bg: '#12161D',
    text: '#A8B1C0',
    grid: 'rgba(148, 163, 184, 0.08)',
    border: '#262E3B',
    crosshair: '#4C576B',
    bull: '#18A979',
    bear: '#E05252',
    warn: '#D99B26',
    info: '#4B91D6',
    bullFill: 'rgba(24, 169, 121, 0.16)',
    bearFill: 'rgba(224, 82, 82, 0.16)',
    warnFill: 'rgba(217, 155, 38, 0.16)',
    infoFill: 'rgba(75, 145, 214, 0.16)',
  };
}

export function LiveChart({ seriesKey, candles, overlays, sessionBands = [], decimals, theme, compact = false, onHoverCandle }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick', Time> | null>(null);
  const markersRef = useRef<ISeriesMarkersPluginApi<Time> | null>(null);
  const hlineSeriesRef = useRef<ISeriesApi<'Line', Time>[]>([]);
  const candleMapRef = useRef<Map<number, OHLCV>>(new Map());
  const overlaysRef = useRef<OverlayPrimitive[]>(overlays);
  const sessionBandsRef = useRef<SessionBand[]>(sessionBands);
  const candlesRef = useRef<OHLCV[]>(candles);
  const hoverCbRef = useRef(onHoverCandle);
  const lastFittedKeyRef = useRef<string>('');
  const rafRef = useRef<number>(0);

  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 });
  const [screenSessions, setScreenSessions] = useState<ScreenSessionBand[]>([]);
  const [screenZones, setScreenZones] = useState<ScreenZone[]>([]);
  const [screenLabels, setScreenLabels] = useState<ScreenLineLabel[]>([]);

  hoverCbRef.current = onHoverCandle;
  overlaysRef.current = overlays;
  sessionBandsRef.current = sessionBands;
  candlesRef.current = candles;

  // Sync SVG overlay coordinates (zones + crisp hline labels) with chart pan/zoom
  const syncSvgOverlay = useCallback(() => {
    const chart = chartRef.current;
    const series = seriesRef.current;
    const el = containerRef.current;
    if (!chart || !series || !el) return;

    const width = el.clientWidth;
    const height = el.clientHeight;
    if (width <= 0 || height <= 0) return;

    const plotRight = Math.max(0, width - chart.priceScale('right').width());
    const curCandles = candlesRef.current;
    const ts = chart.timeScale();
    const visRange = ts.getVisibleRange();
    if (!visRange || curCandles.length === 0) {
      setSvgSize((prev) => (prev.w === width && prev.h === height ? prev : { w: width, h: height }));
      setScreenSessions([]);
      setScreenZones([]);
      setScreenLabels([]);
      return;
    }

    const visFrom = Number(visRange.from);
    const visTo = Number(visRange.to);

    const resolveX = (t: number): number | null => {
      const c = ts.timeToCoordinate(t as UTCTimestamp);
      if (c !== null) return c;
      if (t <= visFrom) return 0;
      if (t >= visTo) return plotRight;
      return null;
    };

    const nextZones: ScreenZone[] = [];
    const nextLabels: ScreenLineLabel[] = [];
    const nextSessions: ScreenSessionBand[] = [];

    for (const b of sessionBandsRef.current) {
      if (b.toTime < visFrom || b.fromTime > visTo) continue;
      const x1Raw = ts.timeToCoordinate(b.fromTime as UTCTimestamp);
      const x2Raw = ts.timeToCoordinate(b.toTime as UTCTimestamp);
      const x1 = x1Raw !== null ? Math.max(0, Math.min(plotRight, x1Raw)) : b.fromTime <= visFrom ? 0 : plotRight;
      const x2 = x2Raw !== null ? Math.max(0, Math.min(plotRight, x2Raw)) : b.toTime >= visTo ? plotRight : 0;
      const left = Math.min(x1, x2);
      const right = Math.max(x1, x2);
      if (right - left < 3) continue;
      nextSessions.push({ id: b.id, x: left, w: right - left, label: b.label, kind: b.kind });
    }

    for (const o of overlaysRef.current) {
      if (o.kind === 'zone') {
        if (o.toTime < visFrom || o.fromTime > visTo) continue;
        const x1Raw = resolveX(o.fromTime);
        const x2Raw = resolveX(o.toTime);
        const yTop = series.priceToCoordinate(o.top);
        const yBot = series.priceToCoordinate(o.bottom);
        if (x1Raw === null || x2Raw === null || yTop === null || yBot === null) continue;
        const x1 = Math.max(0, Math.min(plotRight, Math.min(x1Raw, x2Raw)));
        const x2 = Math.max(0, Math.min(plotRight, Math.max(x1Raw, x2Raw)));
        const top = Math.min(yTop, yBot);
        const bot = Math.max(yTop, yBot);
        if (x2 - x1 < 4 || bot - top < 2) continue;

        let midY: number | undefined;
        if (o.midpoint) {
          const my = series.priceToCoordinate((o.top + o.bottom) / 2);
          if (my !== null) midY = my;
        }
        nextZones.push({
          id: o.id,
          x: x1,
          y: top,
          w: x2 - x1,
          h: bot - top,
          label: o.label,
          tone: o.tone,
          midY,
        });
      } else if (o.kind === 'hline' && o.label) {
        if (o.toTime < visFrom || o.fromTime > visTo) continue;
        const x1Raw = resolveX(o.fromTime);
        const x2Raw = resolveX(o.toTime);
        const py = series.priceToCoordinate(o.price);
        if (x1Raw === null || x2Raw === null || py === null) continue;
        const clampedMid = Math.max(24, Math.min(plotRight - 28, (x1Raw + x2Raw) / 2));
        if (py < 12 || py > height - 30) continue;
        const collides = nextLabels.some(
          (l) => Math.abs(l.x - clampedMid) < 36 && Math.abs(l.y - (py - 5)) < 14
        );
        if (!collides || o.id.startsWith('trade-')) {
          nextLabels.push({
            id: o.id,
            x: clampedMid,
            y: py - 5,
            label: o.label,
            tone: o.tone,
          });
        }
      }
    }

    setSvgSize((prev) => (prev.w === width && prev.h === height ? prev : { w: width, h: height }));
    setScreenSessions(nextSessions);
    setScreenZones(nextZones);
    setScreenLabels(nextLabels.slice(-18)); // keep labels clean without crowding
  }, []);

  const scheduleSync = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(syncSvgOverlay);
  }, [syncSvgOverlay]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const pal = getPalette(theme);
    const chart = createChart(el, {
      width: el.clientWidth || 640,
      height: el.clientHeight || 420,
      layout: {
        background: { type: ColorType.Solid, color: pal.bg },
        textColor: pal.text,
        fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        fontSize: 11,
      },
      grid: {
        vertLines: { color: pal.grid },
        horzLines: { color: pal.grid },
      },
      crosshair: {
        vertLine: { color: pal.crosshair, labelBackgroundColor: pal.border },
        horzLine: { color: pal.crosshair, labelBackgroundColor: pal.border },
      },
      rightPriceScale: {
        borderColor: pal.border,
        scaleMargins: {
          top: 0.16,
          bottom: 0.16,
        },
      },
      timeScale: {
        borderColor: pal.border,
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
        horzTouchDrag: true,
        vertTouchDrag: false,
      },
      handleScale: {
        axisPressedMouseMove: true,
        mouseWheel: true,
        pinch: true,
      },
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: pal.bull,
      downColor: pal.bear,
      borderUpColor: pal.bull,
      borderDownColor: pal.bear,
      wickUpColor: pal.bull,
      wickDownColor: pal.bear,
      priceFormat: {
        type: 'price',
        precision: decimals,
        minMove: Number((1 / Math.pow(10, decimals)).toFixed(decimals)),
      },
    });

    const markersApi = createSeriesMarkers(series, []);

    chart.subscribeCrosshairMove((param) => {
      if (hoverCbRef.current) {
        if (!param.time || typeof param.time !== 'number') {
          hoverCbRef.current(null);
        } else {
          hoverCbRef.current(candleMapRef.current.get(param.time) ?? null);
        }
      }
      scheduleSync();
    });

    chart.timeScale().subscribeVisibleLogicalRangeChange(scheduleSync);
    chart.timeScale().subscribeVisibleTimeRangeChange(scheduleSync);

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        chart.applyOptions({ width: Math.floor(rect.width), height: Math.floor(rect.height) });
        scheduleSync();
      }
    });
    ro.observe(el);

    chartRef.current = chart;
    seriesRef.current = series;
    markersRef.current = markersApi;

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      hlineSeriesRef.current = [];
      markersApi.detach();
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
      markersRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    const series = seriesRef.current;
    if (!chart || !series) return;
    const pal = getPalette(theme);
    chart.applyOptions({
      layout: { background: { type: ColorType.Solid, color: pal.bg }, textColor: pal.text },
      grid: { vertLines: { color: pal.grid }, horzLines: { color: pal.grid } },
      crosshair: {
        vertLine: { color: pal.crosshair, labelBackgroundColor: pal.border },
        horzLine: { color: pal.crosshair, labelBackgroundColor: pal.border },
      },
      rightPriceScale: { borderColor: pal.border },
      timeScale: { borderColor: pal.border },
    });
    series.applyOptions({
      upColor: pal.bull,
      downColor: pal.bear,
      borderUpColor: pal.bull,
      borderDownColor: pal.bear,
      wickUpColor: pal.bull,
      wickDownColor: pal.bear,
    });
    scheduleSync();
  }, [theme, scheduleSync]);

  useEffect(() => {
    seriesRef.current?.applyOptions({
      priceFormat: {
        type: 'price',
        precision: decimals,
        minMove: Number((1 / Math.pow(10, decimals)).toFixed(decimals)),
      },
    });
  }, [decimals]);

  // Update candle series WITHOUT resetting user zoom/pan during Replay stepping!
  useEffect(() => {
    const series = seriesRef.current;
    if (!series) return;
    const map = new Map<number, OHLCV>();
    const formatted = candles.map((c) => {
      map.set(c.time, c);
      return {
        time: c.time as UTCTimestamp,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      };
    });
    candleMapRef.current = map;
    series.setData(formatted);

    // Only fit/reset viewport when switching symbol/timeframe, never on Replay bar steps
    if (lastFittedKeyRef.current !== seriesKey && candles.length > 0) {
      lastFittedKeyRef.current = seriesKey;
      if (candles.length <= 120) {
        chartRef.current?.timeScale().fitContent();
      } else {
        chartRef.current?.timeScale().setVisibleLogicalRange({
          from: candles.length - 88,
          to: candles.length + 5,
        });
      }
    }
    scheduleSync();
  }, [candles, seriesKey, scheduleSync]);

  // Apply markers + horizontal line segments + schedule SVG zone sync
  useEffect(() => {
    const chart = chartRef.current;
    const markersApi = markersRef.current;
    if (!chart || !markersApi) return;

    const pal = getPalette(theme);
    const toneColor = (tone: 'bull' | 'bear' | 'warn' | 'info') =>
      tone === 'bull' ? pal.bull : tone === 'bear' ? pal.bear : tone === 'warn' ? pal.warn : pal.info;

    const markers: SeriesMarker<Time>[] = overlays
      .filter((o): o is Extract<OverlayPrimitive, { kind: 'marker' }> => o.kind === 'marker')
      .map((m): SeriesMarker<Time> => ({
        time: m.time as UTCTimestamp,
        position: m.position === 'above' ? 'aboveBar' : 'belowBar',
        color: toneColor(m.tone),
        shape: m.position === 'above' ? 'arrowDown' : 'arrowUp',
        text: m.label,
      }))
      .sort((a, b) => Number(a.time) - Number(b.time));

    markersApi.setMarkers(markers);

    for (const ls of hlineSeriesRef.current) {
      try {
        chart.removeSeries(ls);
      } catch {
        // already detached
      }
    }
    hlineSeriesRef.current = [];

    const lines = overlays
      .filter((o): o is Extract<OverlayPrimitive, { kind: 'hline' }> => o.kind === 'hline')
      .slice(-50);

    for (const ln of lines) {
      if (ln.toTime <= ln.fromTime) continue;
      const ls = chart.addSeries(LineSeries, {
        color: toneColor(ln.tone),
        lineWidth: 2,
        lineStyle: ln.dashed ? LineStyle.Dashed : LineStyle.Solid,
        lastValueVisible: false,
        priceLineVisible: false,
        crosshairMarkerVisible: false,
      });
      ls.setData([
        { time: ln.fromTime as UTCTimestamp, value: ln.price },
        { time: ln.toTime as UTCTimestamp, value: ln.price },
      ]);
      hlineSeriesRef.current.push(ls);
    }

    scheduleSync();
  }, [overlays, sessionBands, theme, scheduleSync]);

  const pal = getPalette(theme);
  const zoneStroke = (tone: OverlayTone) =>
    tone === 'bull' ? pal.bull : tone === 'bear' ? pal.bear : tone === 'warn' ? pal.warn : pal.info;
  const zoneFill = (tone: OverlayTone) =>
    tone === 'bull' ? pal.bullFill : tone === 'bear' ? pal.bearFill : tone === 'warn' ? pal.warnFill : pal.infoFill;
  const labelColor = (tone: OverlayTone) =>
    tone === 'bull' ? pal.bull : tone === 'bear' ? pal.bear : tone === 'warn' ? pal.warn : pal.info;
  const sessionFill = (kind: SessionBand['kind']) => {
    const a = theme === 'light' ? '0.065' : '0.07';
    if (kind === 'asia') return `rgba(75, 145, 214, ${a})`;
    if (kind === 'london') return `rgba(24, 169, 121, ${a})`;
    if (kind === 'nse') return `rgba(217, 155, 38, ${a})`;
    return `rgba(224, 82, 82, ${a})`;
  };
  const sessionTextColor = (kind: SessionBand['kind']) =>
    kind === 'asia' ? pal.info : kind === 'london' ? pal.bull : kind === 'nse' ? pal.warn : pal.bear;

  return (
    <div className="chart-host-wrap">
      <div ref={containerRef} className={compact ? 'chart-host compact' : 'chart-host'} aria-label="Interactive candlestick chart" />
      {svgSize.w > 0 && (screenSessions.length > 0 || screenZones.length > 0 || screenLabels.length > 0) && (
        <svg
          className="chart-overlay-svg"
          width={svgSize.w}
          height={svgSize.h}
          viewBox={`0 0 ${svgSize.w} ${svgSize.h}`}
          aria-hidden="true"
        >
          {screenSessions.map((sb) => (
            <g key={sb.id}>
              <rect
                x={sb.x}
                y={0}
                width={sb.w}
                height={Math.max(0, svgSize.h - 26)}
                fill={sessionFill(sb.kind)}
              />
              {sb.w >= 26 && (
                <text
                  x={sb.x + sb.w / 2}
                  y={13}
                  textAnchor="middle"
                  fill={sessionTextColor(sb.kind)}
                  fontSize="9"
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight="700"
                  opacity={0.78}
                >
                  {sb.label}
                </text>
              )}
            </g>
          ))}
          {screenZones.map((z) => (
            <g key={z.id}>
              <rect
                x={z.x}
                y={z.y}
                width={z.w}
                height={z.h}
                fill={zoneFill(z.tone)}
                stroke={zoneStroke(z.tone)}
                strokeWidth={1}
                strokeDasharray="4 3"
                rx={2}
              />
              {z.midY !== undefined && (
                <line
                  x1={z.x}
                  x2={z.x + z.w}
                  y1={z.midY}
                  y2={z.midY}
                  stroke={zoneStroke(z.tone)}
                  strokeWidth={1}
                  strokeDasharray="2 3"
                  opacity={0.75}
                />
              )}
              {z.w >= 26 && z.h >= 15 && (
                <text
                  x={z.x + 6}
                  y={z.y + 12}
                  fill={zoneStroke(z.tone)}
                  stroke={pal.bg}
                  strokeWidth={3}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  fontSize="10"
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight="700"
                >
                  {z.w >= 86 ? z.label : z.label.includes('TP') ? 'TP' : z.label.includes('SL') ? 'SL' : z.label.slice(0, 4)}
                </text>
              )}
            </g>
          ))}

          {screenLabels.map((lbl) => (
            <text
              key={lbl.id}
              x={lbl.x}
              y={lbl.y}
              textAnchor="middle"
              fill={labelColor(lbl.tone)}
              stroke={pal.bg}
              strokeWidth={3.5}
              strokeLinejoin="round"
              paintOrder="stroke"
              fontSize="9.5"
              fontFamily="'JetBrains Mono', monospace"
              fontWeight="700"
            >
              {lbl.label}
            </text>
          ))}
        </svg>
      )}
    </div>
  );
}
