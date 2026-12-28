import { useEffect, useRef } from 'react';
import {
  CandlestickSeries,
  ColorType,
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
import type { OverlayPrimitive } from '../../types/detector';

interface Props {
  candles: OHLCV[];
  overlays: OverlayPrimitive[];
  decimals: number;
  theme: 'dark' | 'light';
  onHoverCandle?: (candle: OHLCV | null) => void;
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
  };
}

export function LiveChart({ candles, overlays, decimals, theme, onHoverCandle }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick', Time> | null>(null);
  const markersRef = useRef<ISeriesMarkersPluginApi<Time> | null>(null);
  const candleMapRef = useRef<Map<number, OHLCV>>(new Map());
  const hoverCbRef = useRef(onHoverCandle);

  hoverCbRef.current = onHoverCandle;

  // Create chart once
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
      if (!hoverCbRef.current) return;
      if (!param.time || typeof param.time !== 'number') {
        hoverCbRef.current(null);
        return;
      }
      hoverCbRef.current(candleMapRef.current.get(param.time) ?? null);
    });

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        chart.applyOptions({ width: Math.floor(rect.width), height: Math.floor(rect.height) });
      }
    });
    ro.observe(el);

    chartRef.current = chart;
    seriesRef.current = series;
    markersRef.current = markersApi;

    return () => {
      ro.disconnect();
      markersApi.detach();
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
      markersRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Theme updates without rebuilding chart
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
  }, [theme]);

  // Price format updates when switching symbol
  useEffect(() => {
    seriesRef.current?.applyOptions({
      priceFormat: {
        type: 'price',
        precision: decimals,
        minMove: Number((1 / Math.pow(10, decimals)).toFixed(decimals)),
      },
    });
  }, [decimals]);

  // Update candle series data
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
    if (candles.length > 0 && candles.length <= 120) {
      chartRef.current?.timeScale().fitContent();
    } else if (candles.length > 120) {
      chartRef.current?.timeScale().setVisibleLogicalRange({
        from: candles.length - 88,
        to: candles.length + 3,
      });
    }
  }, [candles]);

  // Apply detector marker overlays
  useEffect(() => {
    const markersApi = markersRef.current;
    if (!markersApi) return;
    const pal = getPalette(theme);
    const markers: SeriesMarker<Time>[] = overlays
      .filter((o): o is Extract<OverlayPrimitive, { kind: 'marker' }> => o.kind === 'marker')
      .map((m): SeriesMarker<Time> => ({
        time: m.time as UTCTimestamp,
        position: m.position === 'above' ? 'aboveBar' : 'belowBar',
        color:
          m.tone === 'bull'
            ? pal.bull
            : m.tone === 'bear'
            ? pal.bear
            : m.tone === 'warn'
            ? pal.warn
            : pal.info,
        shape: m.position === 'above' ? 'arrowDown' : 'arrowUp',
        text: m.label,
      }))
      .sort((a, b) => Number(a.time) - Number(b.time));

    markersApi.setMarkers(markers);
  }, [overlays, theme]);

  return <div ref={containerRef} className="chart-host" aria-label="Interactive candlestick chart" />;
}
