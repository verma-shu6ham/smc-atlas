import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { LiveChart } from '../components/chart/LiveChart';
import { ReplayTradePanel } from '../components/chart/ReplayTradePanel';
import { DETECTOR_REGISTRY } from '../detectors/registry';
import { analyzeCandle, formatPrice } from '../lib/candleMath';
import { availableTimeframesFor, HISTORY_DEPTH_OPTIONS, loadMarketSeries, SYMBOLS, type HistoryDepth } from '../lib/marketApi';
import { classifyRegime, findRegimeWindowStart, type MarketRegimeLabel } from '../lib/marketRegime';
import { computeSessionBands, formatBarTimestamp, getActiveSessionTag, type DisplayTZ, type SessionMode } from '../lib/sessions';
import { buildSyncedHtfCandles, getHtfMapping, readQuickHtfBias } from '../lib/mtfAggregator';
import type { ChartBookmark, PaperTrade } from '../types/curriculum';
import type { MarketSeries, OHLCV, Timeframe } from '../types/market';
import type { OverlayPrimitive } from '../types/detector';

const MIN_REPLAY_BARS = 25;

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

interface Props {
  theme: 'dark' | 'light';
  defaultSymbol: string;
  defaultTimeframe: Timeframe;
  onChangeDefaults: (symbol: string, tf: Timeframe) => void;
  onAddBookmark: (bookmark: ChartBookmark) => void;
  onLogTrade: (trade: PaperTrade) => void;
}

export function SandboxPage({
  theme,
  defaultSymbol,
  defaultTimeframe,
  onChangeDefaults,
  onAddBookmark,
  onLogTrade,
}: Props) {
  const [symbol, setSymbol] = useState(defaultSymbol);
  const [timeframe, setTimeframe] = useState<Timeframe>(defaultTimeframe);
  const [historyDepth, setHistoryDepth] = useState<HistoryDepth>(240);
  const [sessionMode, setSessionMode] = useState<SessionMode>('off');
  const [displayTZ, setDisplayTZ] = useState<DisplayTZ>('IST');
  const [mtfOpen, setMtfOpen] = useState(false);
  const [series, setSeries] = useState<MarketSeries | null>(null);
  const [refreshNonce, setRefreshNonce] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  // Blind Bar-by-Bar Replay + Paper Trade State
  const [replayOn, setReplayOn] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const [maxRevealedIndex, setMaxRevealedIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [openTrade, setOpenTrade] = useState<PaperTrade | null>(null);
  const [lastClosedTrade, setLastClosedTrade] = useState<PaperTrade | null>(null);

  const [hovered, setHovered] = useState<OHLCV | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const reqIdRef = useRef(0);

  // Detector plugin states (Default OFF so eyes train first!)
  const [enabledDetectors, setEnabledDetectors] = useState<Record<string, boolean>>({});
  const [detectorParams, setDetectorParams] = useState<Record<string, Record<string, number | string | boolean>>>(() => {
    const init: Record<string, Record<string, number | string | boolean>> = {};
    for (const d of DETECTOR_REGISTRY) init[d.id] = { ...d.defaultParams };
    return init;
  });

  const [note, setNote] = useState('');
  const [savedFlash, setSavedFlash] = useState(false);

  const meta = SYMBOLS.find((s) => s.id === symbol) ?? SYMBOLS[0];
  const allowedTfs = availableTimeframesFor(symbol);

  const confirmDiscardOpenTrade = useCallback(
    (action: string) => {
      if (!openTrade) return true;
      return window.confirm(
        `You have an open ${openTrade.direction.toUpperCase()} replay trade. ${action} will discard it without logging to your journal. Continue?`
      );
    },
    [openTrade]
  );

  const fetchData = useCallback(async (sym: string, tf: Timeframe, depth: HistoryDepth, force = false) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const reqId = ++reqIdRef.current;

    setLoading(true);
    setLoadProgress(null);
    setError(null);
    setWarning(null);
    setPlaying(false);
    setOpenTrade(null);
    setLastClosedTrade(null);
    try {
      const res = await loadMarketSeries(
        sym,
        tf,
        force,
        depth,
        (loaded, target) => {
          if (reqId === reqIdRef.current) {
            setLoadProgress(`Fetching Coinbase history: ${loaded} / ${target} bars…`);
          }
        },
        controller.signal
      );
      if (reqId !== reqIdRef.current || controller.signal.aborted) return;
      setSeries(res.series);
      setRefreshNonce((n) => n + 1);
      if (res.warning) setWarning(res.warning);
      setReplayOn(false);
      setReplayCount(res.series.candles.length);
      setMaxRevealedIndex(res.series.candles.length);
      setHovered(null);
    } catch (err) {
      if (reqId !== reqIdRef.current || controller.signal.aborted) return;
      setError(err instanceof Error ? err.message : 'Unable to load chart data.');
    } finally {
      if (reqId === reqIdRef.current) {
        setLoading(false);
        setLoadProgress(null);
      }
    }
  }, []);

  useEffect(() => {
    const nextTf = allowedTfs.includes(timeframe) ? timeframe : allowedTfs[0];
    if (nextTf !== timeframe) {
      setTimeframe(nextTf);
      return;
    }
    void fetchData(symbol, timeframe, meta.feed === 'coinbase' ? historyDepth : 240);
    onChangeDefaults(symbol, timeframe);
    return () => abortRef.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbol, timeframe, historyDepth]);

  useEffect(() => {
    if (!playing || !replayOn || !series) return;
    const total = series.candles.length;
    const id = window.setInterval(() => {
      setReplayCount((n) => {
        if (n >= total) {
          setPlaying(false);
          return n;
        }
        const next = n + 1;
        setMaxRevealedIndex((m) => Math.max(m, next));
        return next;
      });
    }, 650);
    return () => window.clearInterval(id);
  }, [playing, replayOn, series]);

  const visibleCandles = useMemo(() => {
    if (!series) return [];
    if (!replayOn) return series.candles;
    return series.candles.slice(0, Math.max(15, replayCount));
  }, [series, replayOn, replayCount]);

  const latestBar = visibleCandles[visibleCandles.length - 1] ?? null;

  // Conservative worst-case SL/TP hit engine evaluated as Replay steps forward
  useEffect(() => {
    if (!openTrade || !latestBar || latestBar.time <= openTrade.entryTime) return;
    const sl = openTrade.stopLoss ?? 0;
    const tp = openTrade.takeProfit ?? 0;
    const riskDist = Math.max(Math.abs(openTrade.entryPrice - sl), 1e-9);
    const feeR = (openTrade.entryPrice * (openTrade.feeBps / 10000)) / riskDist;

    let closed: PaperTrade | null = null;
    const classifyOutcome = (netR: number): PaperTrade['outcome'] =>
      Math.abs(netR) < 0.05 ? 'breakeven' : netR > 0 ? 'win' : 'loss';

    if (openTrade.direction === 'long') {
      if (latestBar.low <= sl) {
        const fill = latestBar.open <= sl ? latestBar.open : sl;
        closed = {
          ...openTrade,
          outcome: 'loss',
          exitTime: latestBar.time,
          exitPrice: fill,
          rMultiple: (fill - openTrade.entryPrice) / riskDist - feeR,
        };
      } else if (latestBar.high >= tp) {
        const netR = (tp - openTrade.entryPrice) / riskDist - feeR;
        closed = {
          ...openTrade,
          outcome: classifyOutcome(netR),
          exitTime: latestBar.time,
          exitPrice: tp,
          rMultiple: netR,
        };
      }
    } else if (openTrade.direction === 'short') {
      if (latestBar.high >= sl) {
        const fill = latestBar.open >= sl ? latestBar.open : sl;
        closed = {
          ...openTrade,
          outcome: 'loss',
          exitTime: latestBar.time,
          exitPrice: fill,
          rMultiple: (openTrade.entryPrice - fill) / riskDist - feeR,
        };
      } else if (latestBar.low <= tp) {
        const netR = (openTrade.entryPrice - tp) / riskDist - feeR;
        closed = {
          ...openTrade,
          outcome: classifyOutcome(netR),
          exitTime: latestBar.time,
          exitPrice: tp,
          rMultiple: netR,
        };
      }
    }

    if (closed) {
      setOpenTrade(null);
      setLastClosedTrade(closed);
      setPlaying(false);
      onLogTrade(closed);
    }
  }, [latestBar, openTrade, onLogTrade]);

  const overlays = useMemo<OverlayPrimitive[]>(() => {
    if (visibleCandles.length === 0) return [];
    const list: OverlayPrimitive[] = [];
    for (const d of DETECTOR_REGISTRY) {
      if (d.available && enabledDetectors[d.id]) {
        list.push(...d.detect(visibleCandles, detectorParams[d.id] ?? d.defaultParams));
      }
    }

    // Draw translucent Risk/Reward zone boxes for active Replay paper trade
    if (openTrade && latestBar && openTrade.stopLoss !== undefined && openTrade.takeProfit !== undefined) {
      const toTime = Math.max(latestBar.time, openTrade.entryTime + 60);
      list.push({
        kind: 'zone',
        id: `trade-tp-${openTrade.id}`,
        fromTime: openTrade.entryTime,
        toTime,
        top: Math.max(openTrade.entryPrice, openTrade.takeProfit),
        bottom: Math.min(openTrade.entryPrice, openTrade.takeProfit),
        label: 'TARGET (TP)',
        tone: 'bull',
      });
      list.push({
        kind: 'zone',
        id: `trade-sl-${openTrade.id}`,
        fromTime: openTrade.entryTime,
        toTime,
        top: Math.max(openTrade.entryPrice, openTrade.stopLoss),
        bottom: Math.min(openTrade.entryPrice, openTrade.stopLoss),
        label: 'RISK (SL)',
        tone: 'bear',
      });
      list.push({
        kind: 'hline',
        id: `trade-entry-${openTrade.id}`,
        fromTime: openTrade.entryTime,
        toTime,
        price: openTrade.entryPrice,
        label: 'ENTRY',
        dashed: false,
        tone: 'info',
      });
    }

    return list;
  }, [visibleCandles, enabledDetectors, detectorParams, openTrade, latestBar]);

  const activeBar = hovered ?? latestBar;
  const anatomy = activeBar ? analyzeCandle(activeBar) : null;
  const regimeInfo = useMemo(() => classifyRegime(visibleCandles), [visibleCandles]);
  const sessionBands = useMemo(
    () => computeSessionBands(visibleCandles, timeframe, sessionMode),
    [visibleCandles, timeframe, sessionMode]
  );
  const activeSessionTag = latestBar ? getActiveSessionTag(latestBar.time, meta.id === 'NIFTY50') : 'Off-Killzone';
  const htfMapping = getHtfMapping(timeframe);
  const syncedHtf = useMemo(
    () => (htfMapping ? buildSyncedHtfCandles(visibleCandles, htfMapping.seconds) : { candles: [], openBarStartSec: null }),
    [visibleCandles, htfMapping]
  );
  const htfBias = useMemo(() => readQuickHtfBias(syncedHtf.candles), [syncedHtf.candles]);

  const toggleReplay = () => {
    if (!series) return;
    if (replayOn && !confirmDiscardOpenTrade('Exiting Replay')) return;
    if (!replayOn && series.candles.length < MIN_REPLAY_BARS) {
      setWarning(`Need at least ${MIN_REPLAY_BARS} bars for Blind Replay — switch to 15m/1H or a Coinbase symbol.`);
      return;
    }
    setOpenTrade(null);
    setLastClosedTrade(null);
    if (!replayOn) {
      const startAt = Math.max(MIN_REPLAY_BARS, series.candles.length - 40);
      setReplayOn(true);
      setReplayCount(startAt);
      setMaxRevealedIndex(startAt);
      setPlaying(false);
    } else {
      setReplayOn(false);
      setPlaying(false);
      setReplayCount(series.candles.length);
      setMaxRevealedIndex(series.candles.length);
    }
  };

  const jumpToRegime = (target: MarketRegimeLabel | 'random') => {
    if (!series || openTrade) return;
    if (series.candles.length < MIN_REPLAY_BARS) return;
    setPlaying(false);
    setOpenTrade(null);
    setLastClosedTrade(null);
    const nextEnd = findRegimeWindowStart(series.candles, target, 60, 40);
    setReplayOn(true);
    setReplayCount(nextEnd);
    setMaxRevealedIndex(nextEnd);
  };

  const handleCloseManual = () => {
    if (!openTrade || !latestBar) return;
    const sl = openTrade.stopLoss ?? openTrade.entryPrice;
    const riskDist = Math.max(Math.abs(openTrade.entryPrice - sl), 1e-9);
    const feeR = (openTrade.entryPrice * (openTrade.feeBps / 10000)) / riskDist;
    const rawMove = openTrade.direction === 'long' ? latestBar.close - openTrade.entryPrice : openTrade.entryPrice - latestBar.close;
    const netR = rawMove / riskDist - feeR;
    const closed: PaperTrade = {
      ...openTrade,
      exitTime: latestBar.time,
      exitPrice: latestBar.close,
      rMultiple: netR,
      outcome: Math.abs(netR) < 0.05 ? 'breakeven' : netR > 0 ? 'win' : 'loss',
    };
    setOpenTrade(null);
    setLastClosedTrade(closed);
    setPlaying(false);
    onLogTrade(closed);
  };

  const handleLogPass = (setupTag: string, passNote: string) => {
    if (!latestBar || replayCount < maxRevealedIndex) return;
    const t: PaperTrade = {
      id: makeId('pass'),
      symbol: meta.label,
      timeframe,
      direction: 'pass',
      setupTag,
      entryTime: latestBar.time,
      entryPrice: latestBar.close,
      riskPct: 0,
      feeBps: 0,
      outcome: 'pass',
      rMultiple: 0,
      regime: regimeInfo.label,
      session: activeSessionTag,
      note: passNote || 'Passed on unclear/choppy price action.',
      createdAt: new Date().toISOString(),
    };
    setLastClosedTrade(t);
    onLogTrade(t);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    onAddBookmark({
      id: makeId('bm'),
      symbol: meta.label,
      timeframe,
      chapterRef: 'Sandbox Note',
      note: note.trim(),
      priceHint: activeBar ? formatPrice(activeBar.close, meta.decimals) : undefined,
      createdAt: new Date().toISOString(),
    });
    setNote('');
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1800);
  };

  const detectorOverlayCount = overlays.filter((o) => !o.id.startsWith('trade-')).length;
  const isPeeking = replayOn && !openTrade && replayCount < maxRevealedIndex;

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Multi-Symbol Chart Sandbox & Replay Trainer
          </div>
          <h1>Practice Blind Decisions on Charts</h1>
          <p className="chapter-lead">
            Turn on <strong>Blind Replay Mode</strong> to take Long / Short / Pass decisions with fees & R-multiples logged automatically — detectors stay <strong>off by default</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {series && (
            <span
              className={`pill ${regimeInfo.tone === 'bull' ? 'pill-live' : regimeInfo.tone === 'bear' ? 'pill-bear' : regimeInfo.tone === 'warn' ? 'pill-warn' : ''}`}
              title={`${regimeInfo.summary} (ER ${regimeInfo.efficiencyRatio}, ATR ${regimeInfo.atrPct}%)`}
            >
              {regimeInfo.label} · ER {regimeInfo.efficiencyRatio}
            </span>
          )}
          {series?.freshness === 'live' ? (
            <span className="pill pill-live"><span className="dot" /> LIVE · Coinbase</span>
          ) : series?.freshness === 'cached' ? (
            <span className="pill pill-warn">CACHED</span>
          ) : (
            <span className="pill" title={meta.note}>SNAPSHOT</span>
          )}
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              if (!confirmDiscardOpenTrade('Refreshing')) return;
              void fetchData(symbol, timeframe, meta.feed === 'coinbase' ? historyDepth : 240, true);
            }}
            disabled={loading}
          >
            <RefreshCw size={13} /> Refresh
          </button>
        </div>
      </header>

      <div className="sandbox-layout">
        <div className="panel" style={{ overflow: 'hidden' }}>
          <div className="sandbox-toolbar">
            <div className="segmented" role="group" aria-label="Select symbol">
              {SYMBOLS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`seg-btn ${symbol === s.id ? 'active' : ''}`}
                  onClick={() => {
                    if (s.id === symbol || !confirmDiscardOpenTrade('Switching symbol')) return;
                    setSymbol(s.id);
                  }}
                >
                  {s.shortLabel}
                </button>
              ))}
            </div>
            <div className="segmented" role="group" aria-label="Select timeframe">
              {allowedTfs.map((tf) => (
                <button
                  key={tf}
                  type="button"
                  className={`seg-btn mono ${timeframe === tf ? 'active' : ''}`}
                  onClick={() => {
                    if (tf === timeframe || !confirmDiscardOpenTrade('Switching timeframe')) return;
                    setTimeframe(tf);
                  }}
                >
                  {tf.toUpperCase()}
                </button>
              ))}
            </div>
            {meta.feed === 'coinbase' && (
              <div className="segmented" role="group" aria-label="Coinbase history depth" title="Paginate real historical bars from Coinbase">
                {HISTORY_DEPTH_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`seg-btn mono ${historyDepth === opt.value ? 'active' : ''}`}
                    onClick={() => {
                      if (opt.value === historyDepth || !confirmDiscardOpenTrade('Changing history depth')) return;
                      setHistoryDepth(opt.value);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
            <div className="segmented" role="group" aria-label="Session shading">
              <button type="button" className={`seg-btn ${sessionMode === 'off' ? 'active' : ''}`} onClick={() => setSessionMode('off')}>No Sess</button>
              <button type="button" className={`seg-btn ${sessionMode === 'global' ? 'active' : ''}`} onClick={() => setSessionMode('global')} title="Winter UTC/IST: Asia (05:30–12:30), London (12:30–15:30), NY (17:30–21:30 IST; −1 hr in US/UK DST)">LDN/NY</button>
              <button type="button" className={`seg-btn ${sessionMode === 'nse' ? 'active' : ''}`} onClick={() => setSessionMode('nse')} title="NSE Cash Market (09:15–15:30 IST, Mon–Fri)">NSE IST</button>
            </div>
            <div className="segmented" role="group" aria-label="Clock timezone">
              <button type="button" className={`seg-btn mono ${displayTZ === 'IST' ? 'active' : ''}`} onClick={() => setDisplayTZ('IST')}>IST</button>
              <button type="button" className={`seg-btn mono ${displayTZ === 'UTC' ? 'active' : ''}`} onClick={() => setDisplayTZ('UTC')}>UTC</button>
            </div>
            {htfMapping && (
              <button
                id="toggle-mtf-btn"
                type="button"
                className={`btn btn-sm ${mtfOpen ? 'btn-primary' : ''}`}
                onClick={() => setMtfOpen((v) => !v)}
                title="Show Higher-Timeframe context strictly from already-revealed candles (zero future leak)"
              >
                MTF {htfMapping.htfLabel}
              </button>
            )}
          </div>

          {warning && (
            <div className="notice-banner">
              <AlertCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span>{warning}</span>
            </div>
          )}

          {meta.feed === 'snapshot' && !warning && (
            <div style={{ padding: '7px 16px', fontSize: 12, color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', background: 'var(--surface-elevated)' }}>
              {meta.note}
            </div>
          )}

          {mtfOpen && htfMapping && syncedHtf.candles.length >= 3 && (
            <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
              <div style={{ padding: '6px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 11.5 }}>
                <span className="mono" style={{ color: 'var(--text-secondary)' }}>
                  <strong>HTF Context ({htfMapping.htfLabel})</strong> · Built from visible bars only (zero future-close leak)
                </span>
                <span className={`pill mono ${htfBias.tone === 'bull' ? 'pill-live' : htfBias.tone === 'bear' ? 'pill-bear' : 'pill-warn'}`} style={{ fontSize: 10.5, padding: '1px 7px' }}>
                  HTF {htfBias.bias}
                </span>
              </div>
              <LiveChart
                seriesKey={`htf:${symbol}:${timeframe}:${htfMapping.htf}:${historyDepth}:${refreshNonce}`}
                candles={syncedHtf.candles}
                overlays={[]}
                decimals={meta.decimals}
                theme={theme}
                compact
              />
            </div>
          )}

          <div className="ohlc-bar mono">
            {activeBar && anatomy ? (
              <>
                <div className="ohlc-values">
                  <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>{formatBarTimestamp(activeBar.time, displayTZ)}</span>
                  <span><strong>O</strong>{formatPrice(activeBar.open, meta.decimals)}</span>
                  <span><strong>H</strong>{formatPrice(activeBar.high, meta.decimals)}</span>
                  <span><strong>L</strong>{formatPrice(activeBar.low, meta.decimals)}</span>
                  <span style={{ color: anatomy.bullish ? 'var(--bull)' : 'var(--bear)', fontWeight: 600 }}>
                    <strong>C</strong>{formatPrice(activeBar.close, meta.decimals)}
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 11.5 }}>
                  <span style={{ color: 'var(--bear)' }}>UW {anatomy.upperWickPct}%</span>
                  <span style={{ color: 'var(--accent)' }}>B {anatomy.bodyPct}%</span>
                  <span style={{ color: 'var(--bull)' }}>LW {anatomy.lowerWickPct}%</span>
                </div>
              </>
            ) : (
              <span style={{ color: 'var(--text-muted)' }}>Hover or drag chart to inspect candle anatomy</span>
            )}
          </div>

          <div style={{ position: 'relative', minHeight: 340 }}>
            {error ? (
              <div className="empty-state" style={{ padding: '60px 20px' }}>
                <p style={{ color: 'var(--bear)', marginBottom: 10 }}>{error}</p>
                <button type="button" className="btn btn-sm" onClick={() => setSymbol('NIFTY50')}>Switch to Offline Snapshot</button>
              </div>
            ) : loading && !series ? (
              <div className="empty-state" style={{ padding: '120px 20px' }}>{loadProgress ?? `Loading ${meta.label} candles…`}</div>
            ) : (
              <LiveChart
                seriesKey={`${symbol}:${timeframe}:${historyDepth}:${refreshNonce}`}
                candles={visibleCandles}
                overlays={overlays}
                sessionBands={sessionBands}
                decimals={meta.decimals}
                theme={theme}
                onHoverCandle={setHovered}
              />
            )}
          </div>

          <div className="replay-bar">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
              <button
                id="toggle-replay-btn"
                type="button"
                className={`btn btn-sm ${replayOn ? 'btn-primary' : ''}`}
                onClick={toggleReplay}
                disabled={!series || (!replayOn && series.candles.length < MIN_REPLAY_BARS)}
                title={
                  series && !replayOn && series.candles.length < MIN_REPLAY_BARS
                    ? `Need ≥ ${MIN_REPLAY_BARS} bars for Blind Replay — switch to 15m/1H or Coinbase`
                    : undefined
                }
              >
                {replayOn ? 'Exit Replay' : 'Blind Replay Mode'}
              </button>

              {replayOn && series && (
                <>
                  <button
                    id="replay-prev-btn"
                    type="button"
                    className="btn btn-sm btn-icon"
                    disabled={replayCount <= 20 || openTrade !== null}
                    onClick={() => setReplayCount((n) => Math.max(20, n - 1))}
                    title={openTrade ? 'Close active trade before rewinding' : 'Previous candle (read-only peek)'}
                    aria-label="Previous candle"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button type="button" className="btn btn-sm btn-icon" onClick={() => setPlaying((p) => !p)} title={playing ? 'Pause replay' : 'Play replay'} aria-label={playing ? 'Pause replay' : 'Play replay'}>
                    {playing ? <Pause size={14} /> : <Play size={14} />}
                  </button>
                  <button
                    id="replay-next-btn"
                    type="button"
                    className="btn btn-sm btn-icon"
                    disabled={replayCount >= series.candles.length}
                    onClick={() =>
                      setReplayCount((n) => {
                        const next = Math.min(series.candles.length, n + 1);
                        setMaxRevealedIndex((m) => Math.max(m, next));
                        return next;
                      })
                    }
                    title="Next candle"
                    aria-label="Next candle"
                  >
                    <ChevronRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    disabled={openTrade !== null}
                    onClick={() => {
                      const startAt = Math.max(MIN_REPLAY_BARS, series.candles.length - 40);
                      setPlaying(false);
                      setOpenTrade(null);
                      setLastClosedTrade(null);
                      setReplayCount(startAt);
                      setMaxRevealedIndex(startAt);
                    }}
                    title={openTrade ? 'Close active trade before restarting' : 'Restart replay'}
                    aria-label="Restart replay"
                  >
                    <RotateCcw size={13} />
                  </button>
                  <div className="segmented" style={{ marginLeft: 4, opacity: openTrade ? 0.45 : 1 }} role="group" aria-label="Jump to market regime">
                    <button type="button" className="seg-btn" style={{ fontSize: 11 }} disabled={openTrade !== null} onClick={() => jumpToRegime('random')}>Rnd</button>
                    <button type="button" className="seg-btn" style={{ fontSize: 11 }} disabled={openTrade !== null} onClick={() => jumpToRegime('Choppy Range')}>Chop</button>
                    <button type="button" className="seg-btn" style={{ fontSize: 11 }} disabled={openTrade !== null} onClick={() => jumpToRegime('High-Vol Whip')}>Whip</button>
                    <button type="button" className="seg-btn" style={{ fontSize: 11 }} disabled={openTrade !== null} onClick={() => jumpToRegime('Clean Trend')}>Trend</button>
                  </div>
                </>
              )}
            </div>

            <div className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              {series ? `${visibleCandles.length} / ${series.candles.length} bars` : '—'}
              {loadProgress ? ` · ${loadProgress}` : ''}
              {detectorOverlayCount > 0 && ` · ${detectorOverlayCount} overlays`}
            </div>
          </div>
        </div>

        {/* Right Side: Blind Decision Ticket (in Replay) + Detector Tray + Quick Note */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {replayOn && latestBar && (
            <ReplayTradePanel
              symbolLabel={meta.label}
              timeframe={timeframe}
              decimals={meta.decimals}
              currentBar={latestBar}
              openTrade={openTrade}
              lastClosedTrade={lastClosedTrade}
              regimeLabel={regimeInfo.label}
              sessionLabel={activeSessionTag}
              isPeeking={isPeeking}
              maxRevealedIndex={maxRevealedIndex}
              onPlaceTrade={(t) => {
                if (isPeeking) return;
                setLastClosedTrade(null);
                setOpenTrade(t);
              }}
              onCloseManual={handleCloseManual}
              onLogPass={handleLogPass}
            />
          )}

          <div className="panel">
            <div className="panel-header" style={{ padding: '12px 14px' }}>
              <div>
                <div className="panel-title">Chapter Detectors</div>
                <div className="panel-sub">Stack rules one chapter at a time</div>
              </div>
            </div>

            <div>
              {DETECTOR_REGISTRY.map((d) => {
                const isOn = Boolean(enabledDetectors[d.id]);
                return (
                  <div key={d.id} className="detector-row" style={{ opacity: d.available ? 1 : 0.65 }}>
                    <div className="detector-head">
                      <div>
                        <div className="detector-name" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          {!d.available && <Lock size={12} style={{ color: 'var(--text-muted)' }} />}
                          <span>Ch.{d.chapter} · {d.label}</span>
                        </div>
                        <div className="detector-meta">{d.shortHint}</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isOn}
                        aria-label={`Toggle ${d.label}`}
                        disabled={!d.available}
                        className={`switch-btn ${isOn ? 'on' : ''}`}
                        onClick={() => setEnabledDetectors((prev) => ({ ...prev, [d.id]: !prev[d.id] }))}
                      />
                    </div>

                    {d.available && isOn && (
                      <div style={{ paddingTop: 6, display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {d.paramSchema.map((field) => {
                          const val = detectorParams[d.id]?.[field.key] ?? field.default;
                          if (field.type === 'number') {
                            return (
                              <div key={field.key} className="slider-item">
                                <label htmlFor={`param-${d.id}-${field.key}`} style={{ marginBottom: 3, fontSize: 11.5 }}>
                                  <span>{field.label}</span>
                                  <span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                                    {String(val)}{field.unit ?? ''}
                                  </span>
                                </label>
                                <input
                                  id={`param-${d.id}-${field.key}`}
                                  type="range"
                                  min={field.min}
                                  max={field.max}
                                  step={field.step}
                                  value={Number(val)}
                                  onChange={(e) =>
                                    setDetectorParams((prev) => ({
                                      ...prev,
                                      [d.id]: { ...prev[d.id], [field.key]: Number(e.target.value) },
                                    }))
                                  }
                                />
                              </div>
                            );
                          }
                          if (field.type === 'select') {
                            return (
                              <div key={field.key} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                                <label htmlFor={`param-${d.id}-${field.key}`} style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                                  {field.label}
                                </label>
                                <select
                                  id={`param-${d.id}-${field.key}`}
                                  value={String(val)}
                                  onChange={(e) =>
                                    setDetectorParams((prev) => ({
                                      ...prev,
                                      [d.id]: { ...prev[d.id], [field.key]: e.target.value },
                                    }))
                                  }
                                  style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--bg-subtle)', fontSize: 12 }}
                                >
                                  {field.options.map((o) => (
                                    <option key={o.value} value={o.value}>{o.label}</option>
                                  ))}
                                </select>
                              </div>
                            );
                          }
                          if (field.type === 'boolean') {
                            return (
                              <label
                                key={field.key}
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-secondary)', cursor: 'pointer' }}
                              >
                                <span>{field.label}</span>
                                <input
                                  type="checkbox"
                                  checked={Boolean(val)}
                                  onChange={(e) =>
                                    setDetectorParams((prev) => ({
                                      ...prev,
                                      [d.id]: { ...prev[d.id], [field.key]: e.target.checked },
                                    }))
                                  }
                                />
                              </label>
                            );
                          }
                          return null;
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel panel-pad">
            <h3 className="panel-title" style={{ marginBottom: 4 }}>Save Observation</h3>
            <p className="panel-sub" style={{ marginBottom: 10 }}>Record what you notice on {meta.shortLabel} ({timeframe.toUpperCase()})</p>
            <form className="note-form" onSubmit={handleSaveNote}>
              <textarea className="textarea" placeholder="e.g., Swept EQL then displaced upward leaving a gap…" value={note} onChange={(e) => setNote(e.target.value)} />
              <button type="submit" className="btn btn-sm btn-primary" disabled={!note.trim()}>
                {savedFlash ? <Check size={14} /> : <BookmarkPlus size={14} />}
                {savedFlash ? 'Saved to Roadmap' : 'Save Note Offline'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
