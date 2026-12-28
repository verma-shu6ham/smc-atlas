import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { createOrderBook, type BookLevel } from './data';

interface FillReport {
  side: 'BUY' | 'SELL';
  requestedSize: number;
  filledSize: number;
  topPrice: number;
  avgPrice: number;
  slippage: number;
  levelsSwept: number;
  note: string;
}

export function OrderBookLab() {
  const [depth, setDepth] = useState<'deep' | 'thin'>('deep');
  const [book, setBook] = useState(() => createOrderBook('deep'));
  const [size, setSize] = useState(50);
  const [lastFill, setLastFill] = useState<FillReport | null>(null);

  const resetBook = (nextDepth: 'deep' | 'thin' = depth) => {
    setDepth(nextDepth);
    setBook(createOrderBook(nextDepth));
    setLastFill(null);
  };

  const bestAsk = book.asks.length ? Math.min(...book.asks.map((l) => l.price)) : null;
  const bestBid = book.bids.length ? Math.max(...book.bids.map((l) => l.price)) : null;
  const spread = bestAsk !== null && bestBid !== null ? (bestAsk - bestBid).toFixed(2) : '—';

  const maxDepth = Math.max(
    ...book.asks.map((l) => l.size),
    ...book.bids.map((l) => l.size),
    40
  );

  const executeMarket = (side: 'BUY' | 'SELL') => {
    const source: BookLevel[] =
      side === 'BUY'
        ? [...book.asks].sort((a, b) => a.price - b.price) // cheapest ask first
        : [...book.bids].sort((a, b) => b.price - a.price); // highest bid first

    if (source.length === 0) return;

    let remaining = size;
    let totalCost = 0;
    let filled = 0;
    let levelsSwept = 0;
    const topPrice = source[0].price;

    const updated = source
      .map((lvl) => {
        if (remaining <= 0) return lvl;
        const take = Math.min(remaining, lvl.size);
        if (take > 0) {
          remaining -= take;
          filled += take;
          totalCost += take * lvl.price;
          levelsSwept++;
        }
        return { ...lvl, size: lvl.size - take };
      })
      .filter((lvl) => lvl.size > 0);

    const avgPrice = filled > 0 ? totalCost / filled : topPrice;
    const slippage = Math.abs(avgPrice - topPrice);

    setBook((prev) =>
      side === 'BUY'
        ? { ...prev, asks: [...updated].sort((a, b) => b.price - a.price) }
        : { ...prev, bids: [...updated].sort((a, b) => b.price - a.price) }
    );

    setLastFill({
      side,
      requestedSize: size,
      filledSize: filled,
      topPrice,
      avgPrice,
      slippage,
      levelsSwept,
      note:
        levelsSwept === 1
          ? 'Top-of-book depth absorbed your entire order with zero slippage.'
          : remaining > 0
          ? 'Book exhausted! Thin liquidity forced partial fill across every level.'
          : `Consumed ${levelsSwept} resting price levels — aggressive order pushed price ${side === 'BUY' ? 'UP' : 'DOWN'}.`,
    });
  };

  const addPassiveLimit = (side: 'BUY' | 'SELL') => {
    setLastFill(null);
    if (side === 'BUY') {
      const target = bestBid !== null ? bestBid : 99.8;
      setBook((prev) => {
        const exists = prev.bids.find((l) => Math.abs(l.price - target) < 0.001);
        const bids = exists
          ? prev.bids.map((l) => (l === exists ? { ...l, size: l.size + 30 } : l))
          : [...prev.bids, { price: Number(target.toFixed(1)), size: 30 }].sort((a, b) => b.price - a.price);
        return { ...prev, bids };
      });
    } else {
      const target = bestAsk !== null ? bestAsk : 100.4;
      setBook((prev) => {
        const exists = prev.asks.find((l) => Math.abs(l.price - target) < 0.001);
        const asks = exists
          ? prev.asks.map((l) => (l === exists ? { ...l, size: l.size + 30 } : l))
          : [...prev.asks, { price: Number(target.toFixed(1)), size: 30 }].sort((a, b) => b.price - a.price);
        return { ...prev, asks };
      });
    }
  };

  return (
    <div className="lab-grid">
      {/* Left: Visual Order Book */}
      <div className="panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">Simulated Limit Order Book</div>
            <div className="panel-sub">Fire Market orders to watch liquidity get consumed live</div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <div className="segmented">
              <button
                type="button"
                className={`seg-btn ${depth === 'deep' ? 'active' : ''}`}
                onClick={() => resetBook('deep')}
              >
                Deep (Major)
              </button>
              <button
                type="button"
                className={`seg-btn ${depth === 'thin' ? 'active' : ''}`}
                onClick={() => resetBook('thin')}
              >
                Thin (Illiquid)
              </button>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => resetBook(depth)}
              aria-label="Reset order book"
              title="Reset order book"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        <div style={{ padding: '14px 16px' }}>
          {/* Column headers */}
          <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>
            <span>ASKS (Resting Limit Sells)</span>
            <span>SIZE</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {book.asks.length === 0 ? (
              <div className="empty-state" style={{ padding: '12px' }}>All Ask liquidity swept!</div>
            ) : (
              book.asks.map((lvl) => (
                <div
                  key={`ask-${lvl.price}`}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '6px 10px',
                    borderRadius: 6,
                    overflow: 'hidden',
                    background: 'var(--bg-subtle)',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      right: 0,
                      width: `${Math.min(100, (lvl.size / maxDepth) * 100)}%`,
                      background: 'var(--bear-soft)',
                      transition: 'width 0.25s ease',
                    }}
                  />
                  <span className="mono" style={{ position: 'relative', color: 'var(--bear)', fontWeight: 600, fontSize: 12.5 }}>
                    {lvl.price.toFixed(1)}
                  </span>
                  <span className="mono" style={{ position: 'relative', color: 'var(--text)', fontSize: 12 }}>
                    {lvl.size} lots
                  </span>
                </div>
              ))
            )}
          </div>

          {/* Spread Strip */}
          <div
            className="mono"
            style={{
              margin: '12px 0',
              padding: '8px 12px',
              borderRadius: 8,
              border: '1px solid var(--border-strong)',
              background: 'var(--surface-elevated)',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 12,
            }}
          >
            <span style={{ color: 'var(--text-muted)' }}>BID / ASK SPREAD</span>
            <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{spread}</span>
          </div>

          <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>
            <span>BIDS (Resting Limit Buys)</span>
            <span>SIZE</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {book.bids.length === 0 ? (
              <div className="empty-state" style={{ padding: '12px' }}>All Bid liquidity swept!</div>
            ) : (
              book.bids.map((lvl) => (
                <div
                  key={`bid-${lvl.price}`}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '6px 10px',
                    borderRadius: 6,
                    overflow: 'hidden',
                    background: 'var(--bg-subtle)',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      right: 0,
                      width: `${Math.min(100, (lvl.size / maxDepth) * 100)}%`,
                      background: 'var(--bull-soft)',
                      transition: 'width 0.25s ease',
                    }}
                  />
                  <span className="mono" style={{ position: 'relative', color: 'var(--bull)', fontWeight: 600, fontSize: 12.5 }}>
                    {lvl.price.toFixed(1)}
                  </span>
                  <span className="mono" style={{ position: 'relative', color: 'var(--text)', fontSize: 12 }}>
                    {lvl.size} lots
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Right: Execution Controls & Slippage Readout */}
      <div className="panel panel-pad">
        <h3 className="panel-title" style={{ marginBottom: 4 }}>Send Simulated Orders</h3>
        <p className="panel-sub" style={{ marginBottom: 16 }}>
          Compare aggressive <strong>Market</strong> orders (consume liquidity) vs. passive <strong>Limit</strong> orders (add liquidity).
        </p>

        <div className="slider-item" style={{ marginBottom: 16 }}>
          <label htmlFor="order-size-slider">
            <span>Order Size</span>
            <span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>{size} lots</span>
          </label>
          <input
            id="order-size-slider"
            type="range"
            min={10}
            max={120}
            step={10}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
          <button
            id="market-buy-btn"
            type="button"
            className="btn"
            style={{ background: 'var(--bull-soft)', borderColor: 'var(--bull-border)', color: 'var(--bull)', fontWeight: 600 }}
            onClick={() => executeMarket('BUY')}
          >
            Market Buy {size}
          </button>
          <button
            id="market-sell-btn"
            type="button"
            className="btn"
            style={{ background: 'var(--bear-soft)', borderColor: 'var(--bear-border)', color: 'var(--bear)', fontWeight: 600 }}
            onClick={() => executeMarket('SELL')}
          >
            Market Sell {size}
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button type="button" className="btn btn-sm" onClick={() => addPassiveLimit('BUY')}>
            + Limit Buy (30)
          </button>
          <button type="button" className="btn btn-sm" onClick={() => addPassiveLimit('SELL')}>
            + Limit Sell (30)
          </button>
        </div>

        {lastFill ? (
          <div className="story-callout" style={{ marginTop: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span className="story-callout-title" style={{ margin: 0 }}>
                {lastFill.side} Filled ({lastFill.filledSize}/{lastFill.requestedSize})
              </span>
              <span className={`pill ${lastFill.slippage > 0 ? 'pill-warn' : 'pill-live'} mono`}>
                Slip: {lastFill.slippage.toFixed(2)}
              </span>
            </div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 6 }}>
              <span>Top: {lastFill.topPrice.toFixed(1)}</span>
              <span>Avg Fill: {lastFill.avgPrice.toFixed(2)}</span>
              <span>Levels: {lastFill.levelsSwept}</span>
            </div>
            <p>{lastFill.note}</p>
          </div>
        ) : (
          <div className="story-callout" style={{ marginTop: 18 }}>
            <div className="story-callout-title">Try This Experiment</div>
            <p>
              Switch to <strong>Thin (Illiquid)</strong>, set size to <strong>80 lots</strong>, and hit <strong>Market Buy</strong>. Watch how fast the average fill price jumps above the top Ask — that is <strong>slippage</strong> in action.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
