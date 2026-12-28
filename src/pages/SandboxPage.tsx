import { useCallback, useEffect, useMemo, useState } from 'react';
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
import { DETECTOR_REGISTRY } from '../detectors/registry';
import { analyzeCandle, formatPrice } from '../lib/candleMath';
import { availableTimeframesFor, loadMarketSeries, SYMBOLS } from '../lib/marketApi';
import type { ChartBookmark } from '../types/curriculum';
import type { MarketSeries, OHLCV, Timeframe } from '../types/market';
import type { OverlayPrimitive } from '../types/detector';

interface Props {
  theme: 'dark' | 'light';
  defaultSymbol: string;
  defaultTimeframe: Timeframe;
  onChangeDefaults: (symbol: string, tf: Timeframe) => void;
  onAddBookmark: (bookmark: ChartBookmark) => void;
}

export function SandboxPage({ theme, defaultSymbol, defaultTimeframe, onChangeDefaults, onAddBookmark }: Props) {
  const [symbol, setSymbol] = useState(defaultSymbol);
  const [timeframe, setTimeframe] = useState<Timeframe>(defaultTimeframe);
  const [series, setSeries] = useState<MarketSeries | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  // Blind Bar-by-Bar Replay State
  const [replayOn, setReplayOn] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Hovered candle OHLC inspector
  const [hovered, setHovered] = useState<OHLCV | null>(null);

  // Detector plugin states (Default OFF so eyes train first!)
  const [enabledDetectors, setEnabledDetectors] = useState<Record<string, boolean>>({
    'ch01-rejection-wicks': false,
  });
  const [detectorParams, setDetectorParams] = useState<Record<string, Record<string, number | string | boolean>>>(() => {
    const init: Record<string, Record<string, number | string | boolean>> = {};
    for (const d of DETECTOR_REGISTRY) init[d.id] = { ...d.defaultParams };
    return init;
  });

  // Observation note form
  const [note, setNote] = useState('');
  const [savedFlash, setSavedFlash] = useState(false);

  const meta = SYMBOLS.find((s) => s.id === symbol) ?? SYMBOLS[0];
  const allowedTfs = availableTimeframesFor(symbol);

  const fetchData = useCallback(
    async (sym: string, tf: Timeframe, force = false) => {
      setLoading(true);
      setError(null);
      setWarning(null);
      setPlaying(false);
      try {
        const res = await loadMarketSeries(sym, tf, force);
        setSeries(res.series);
        if (res.warning) setWarning(res.warning);
        setReplayOn(false);
        setReplayCount(res.series.candles.length);
        setHovered(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load chart data.');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const nextTf = allowedTfs.includes(timeframe) ? timeframe : allowedTfs[0];
    if (nextTf !== timeframe) {
      setTimeframe(nextTf);
      return;
    }
    void fetchData(symbol, timeframe);
    onChangeDefaults(symbol, timeframe);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbol, timeframe]);

  // Auto-play timer for bar-by-bar replay
  useEffect(() => {
    if (!playing || !replayOn || !series) return;
    if (replayCount >= series.candles.length) {
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      setReplayCount((n) => {
        if (n >= series.candles.length) {
          setPlaying(false);
          return n;
        }
        return n + 1;
      });
    }, 650);
    return () => window.clearInterval(id);
  }, [playing, replayOn, replayCount, series]);

  const visibleCandles = useMemo(() => {
    if (!series) return [];
    if (!replayOn) return series.candles;
    return series.candles.slice(0, Math.max(15, replayCount));
  }, [series, replayOn, replayCount]);

  const overlays = useMemo<OverlayPrimitive[]>(() => {
    if (visibleCandles.length === 0) return [];
    const list: OverlayPrimitive[] = [];
    for (const d of DETECTOR_REGISTRY) {
      if (d.available && enabledDetectors[d.id]) {
        list.push(...d.detect(visibleCandles, detectorParams[d.id] ?? d.defaultParams));
      }
    }
    return list;
  }, [visibleCandles, enabledDetectors, detectorParams]);

  const activeBar = hovered ?? visibleCandles[visibleCandles.length - 1] ?? null;
  const anatomy = activeBar ? analyzeCandle(activeBar) : null;

  const toggleReplay = () => {
    if (!series) return;
    if (!replayOn) {
      setReplayOn(true);
      setReplayCount(Math.max(25, series.candles.length - 25));
      setPlaying(false);
    } else {
      setReplayOn(false);
      setPlaying(false);
      setReplayCount(series.candles.length);
    }
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    const bm: ChartBookmark = {
      id: `bm-${Date.now()}`,
      symbol: meta.label,
      timeframe,
      chapterRef: 'Ch. 1 Practice',
      note: note.trim(),
      priceHint: activeBar ? formatPrice(activeBar.close, meta.decimals) : undefined,
      createdAt: new Date().toISOString(),
    };
    onAddBookmark(bm);
    setNote('');
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1800);
  };

  const activeWickCount = overlays.length;

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Multi-Symbol Chart Sandbox
          </div>
          <h1>Practice on Real & Snapshot Charts</h1>
          <p className="chapter-lead">
            Hover or tap any candle to inspect OHLC pressure ratios. Overlays stay <strong>off by default</strong> — spot rejection wicks first, then toggle the detector to verify.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {series?.freshness === 'live' ? (
            <span className="pill pill-live">
              <span className="dot" /> LIVE · Coinbase
            </span>
          ) : series?.freshness === 'cached' ? (
            <span className="pill pill-warn">CACHED</span>
          ) : (
            <span className="pill" title={meta.note}>
              SNAPSHOT
            </span>
          )}
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => void fetchData(symbol, timeframe, true)}
            disabled={loading}
            title="Refresh candles"
          >
            <RefreshCw size={13} />
            Refresh
          </button>
        </div>
      </header>

      <div className="sandbox-layout">
        {/* Main Chart Column */}
        <div className="panel" style={{ overflow: 'hidden' }}>
          {/* Symbol & Timeframe Bar */}
          <div className="sandbox-toolbar">
            <div className="segmented" role="group" aria-label="Select symbol">
              {SYMBOLS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`seg-btn ${symbol === s.id ? 'active' : ''}`}
                  onClick={() => setSymbol(s.id)}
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
                  onClick={() => setTimeframe(tf)}
                >
                  {tf.toUpperCase()}
                </button>
              ))}
            </div>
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

          {/* Crosshair OHLC + Chapter 1 Anatomy Bar */}
          <div className="ohlc-bar mono">
            {activeBar && anatomy ? (
              <>
                <div className="ohlc-values">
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

          {/* Chart Canvas */}
          <div style={{ position: 'relative', minHeight: 340 }}>
            {error ? (
              <div className="empty-state" style={{ padding: '60px 20px' }}>
                <p style={{ color: 'var(--bear)', marginBottom: 10 }}>{error}</p>
                <button type="button" className="btn btn-sm" onClick={() => setSymbol('NIFTY50')}>
                  Switch to Offline Snapshot
                </button>
              </div>
            ) : loading && !series ? (
              <div className="empty-state" style={{ padding: '120px 20px' }}>
                Loading {meta.label} candles…
              </div>
            ) : (
              <LiveChart
                candles={visibleCandles}
                overlays={overlays}
                decimals={meta.decimals}
                theme={theme}
                onHoverCandle={setHovered}
              />
            )}
          </div>

          {/* Blind Bar-by-Bar Replay Bar */}
          <div className="replay-bar">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
              <button
                id="toggle-replay-btn"
                type="button"
                className={`btn btn-sm ${replayOn ? 'btn-primary' : ''}`}
                onClick={toggleReplay}
                disabled={!series}
              >
                {replayOn ? 'Exit Replay' : 'Blind Replay Mode'}
              </button>

              {replayOn && series && (
                <>
                  <button
                    type="button"
                    className="btn btn-sm btn-icon"
                    disabled={replayCount <= 20}
                    onClick={() => setReplayCount((n) => Math.max(20, n - 1))}
                    title="Previous candle"
                    aria-label="Previous candle"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-icon"
                    onClick={() => setPlaying((p) => !p)}
                    title={playing ? 'Pause replay' : 'Play replay'}
                    aria-label={playing ? 'Pause replay' : 'Play replay'}
                  >
                    {playing ? <Pause size={14} /> : <Play size={14} />}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-icon"
                    disabled={replayCount >= series.candles.length}
                    onClick={() => setReplayCount((n) => Math.min(series.candles.length, n + 1))}
                    title="Next candle"
                    aria-label="Next candle"
                  >
                    <ChevronRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => {
                      setPlaying(false);
                      setReplayCount(Math.max(25, series.candles.length - 25));
                    }}
                    title="Restart replay"
                    aria-label="Restart replay"
                  >
                    <RotateCcw size={13} />
                  </button>
                </>
              )}
            </div>

            <div className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              {series ? `${visibleCandles.length} / ${series.candles.length} bars` : '—'}
              {enabledDetectors['ch01-rejection-wicks'] && ` · ${activeWickCount} flagged`}
            </div>
          </div>
        </div>

        {/* Right Side: Composable Detector Plugins + Quick Note */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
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
                        onClick={() =>
                          setEnabledDetectors((prev) => ({ ...prev, [d.id]: !prev[d.id] }))
                        }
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
                                  style={{
                                    padding: '6px 8px',
                                    borderRadius: 6,
                                    border: '1px solid var(--border)',
                                    background: 'var(--bg-subtle)',
                                    fontSize: 12,
                                  }}
                                >
                                  {field.options.map((o) => (
                                    <option key={o.value} value={o.value}>
                                      {o.label}
                                    </option>
                                  ))}
                                </select>
                              </div>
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

          {/* Save Chart Observation */}
          <div className="panel panel-pad">
            <h3 className="panel-title" style={{ marginBottom: 4 }}>Save Observation</h3>
            <p className="panel-sub" style={{ marginBottom: 10 }}>
              Record what you notice on {meta.shortLabel} ({timeframe.toUpperCase()})
            </p>
            <form className="note-form" onSubmit={handleSaveNote}>
              <textarea
                className="textarea"
                placeholder="e.g., Strong lower rejection wick after sweeping recent low…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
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
