import { useState } from 'react';
import { CandlestickChart, Layers, AlertTriangle, CheckSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import type { ChapterProgress } from '../../types/curriculum';
import { CandleAnatomyLab } from './CandleAnatomyLab';
import { TimeframeCompressionLab } from './TimeframeCompressionLab';
import { TrapsAndRules } from './TrapsAndRules';
import { SpotItAndQuiz } from './SpotItAndQuiz';

type Tab = 'anatomy' | 'compression' | 'traps' | 'quiz';

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function Chapter01Page({ progress, onSaveProgress, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('anatomy');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part I · Chapter 01
          </div>
          <h1>Anatomy of a Candlestick & Price Delivery</h1>
          <p className="chapter-lead">
            Learn to read every candle as a live auction between buyers and sellers — then test your eye directly on real BTC, Gold, EUR/USD, and NIFTY 50 charts.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && (
            <span className="pill pill-live">
              <CheckCircle2 size={13} />
              Completed
            </span>
          )}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try Live Wicks <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist" aria-label="Chapter 1 sections">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'anatomy'}
          className={`tab-btn ${tab === 'anatomy' ? 'active' : ''}`}
          onClick={() => setTab('anatomy')}
        >
          <CandlestickChart size={15} />
          1. OHLC Lab
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'compression'}
          className={`tab-btn ${tab === 'compression' ? 'active' : ''}`}
          onClick={() => setTab('compression')}
        >
          <Layers size={15} />
          2. 1H = 4×15m
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'traps'}
          className={`tab-btn ${tab === 'traps' ? 'active' : ''}`}
          onClick={() => setTab('traps')}
        >
          <AlertTriangle size={15} />
          3. Traps & Rules
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'quiz'}
          className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`}
          onClick={() => setTab('quiz')}
        >
          <CheckSquare size={15} />
          4. Drill & Quiz
        </button>
      </nav>

      {tab === 'anatomy' && <CandleAnatomyLab />}
      {tab === 'compression' && <TimeframeCompressionLab />}
      {tab === 'traps' && <TrapsAndRules />}
      {tab === 'quiz' && (
        <SpotItAndQuiz
          bestQuizScore={progress?.bestQuizScore ?? null}
          completed={Boolean(progress?.completed)}
          onFinishQuiz={onSaveProgress}
          onOpenSandbox={onOpenSandbox}
        />
      )}

      {/* Bottom Step Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
        <button
          type="button"
          className="btn"
          disabled={tab === 'anatomy'}
          onClick={() => {
            const order: Tab[] = ['anatomy', 'compression', 'traps', 'quiz'];
            const idx = order.indexOf(tab);
            if (idx > 0) setTab(order[idx - 1]);
          }}
        >
          Previous Step
        </button>

        {tab !== 'quiz' ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              const order: Tab[] = ['anatomy', 'compression', 'traps', 'quiz'];
              const idx = order.indexOf(tab);
              if (idx < order.length - 1) setTab(order[idx + 1]);
            }}
          >
            Next Step <ArrowRight size={14} />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={onOpenSandbox}>
            Open Chart Sandbox <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
