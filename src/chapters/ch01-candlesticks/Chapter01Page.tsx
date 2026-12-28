import { useState } from 'react';
import { BookOpen, CandlestickChart, Layers, AlertTriangle, CheckSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress } from '../../types/curriculum';
import { CH01_GUIDE } from './guide';
import { CandleAnatomyLab } from './CandleAnatomyLab';
import { TimeframeCompressionLab } from './TimeframeCompressionLab';
import { TrapsAndRules } from './TrapsAndRules';
import { SpotItAndQuiz } from './SpotItAndQuiz';

type Tab = 'guide' | 'anatomy' | 'compression' | 'traps' | 'quiz';
const ORDER: Tab[] = ['guide', 'anatomy', 'compression', 'traps', 'quiz'];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function Chapter01Page({ progress, onSaveProgress, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part I · Chapter 01
          </div>
          <h1>Anatomy of a Candlestick & Price Delivery</h1>
          <p className="chapter-lead">
            Start with the 2-minute plain-English guide, then explore interactive labs and test your eye on real charts.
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
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} />
          0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'anatomy'} className={`tab-btn ${tab === 'anatomy' ? 'active' : ''}`} onClick={() => setTab('anatomy')}>
          <CandlestickChart size={15} />
          1. OHLC Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'compression'} className={`tab-btn ${tab === 'compression' ? 'active' : ''}`} onClick={() => setTab('compression')}>
          <Layers size={15} />
          2. 1H = 4×15m
        </button>
        <button type="button" role="tab" aria-selected={tab === 'traps'} className={`tab-btn ${tab === 'traps' ? 'active' : ''}`} onClick={() => setTab('traps')}>
          <AlertTriangle size={15} />
          3. Traps & Rules
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} />
          4. Drill & Quiz
        </button>
      </nav>

      {tab === 'guide' && (
        <ChapterGuide content={CH01_GUIDE} nextLabel="Open 1. OHLC Lab" onStartLab={() => setTab('anatomy')} />
      )}
      {tab === 'anatomy' && (
        <>
          <TryThisCard
            steps={[
              'Tap "Upper Sweep" — notice the upper wick takes up 86% of the candle while Close sits down at 5%.',
              'Tap "Weak Breakout" — even though it is green, notice why sellers actually dominated the highs.',
              'Now drag "Close" near the top yourself and watch the Body % turn into a Bullish Expansion candle.',
            ]}
          />
          <CandleAnatomyLab />
        </>
      )}
      {tab === 'compression' && (
        <>
          <TryThisCard
            steps={[
              'Keep "Fake Breakout / Sweep" selected and click "Replay 1 → 4" to watch each 15m bar build the 1H wick.',
              'Notice the dashed gold Open line stays locked on the 1st 15m Open while the Close line tracks the latest bar.',
              'Switch to "V-Shape Reversal" — ask yourself: could you guess that huge panic drop just from the 1H bar?',
            ]}
          />
          <TimeframeCompressionLab />
        </>
      )}
      {tab === 'traps' && <TrapsAndRules />}
      {tab === 'quiz' && (
        <SpotItAndQuiz
          bestQuizScore={progress?.bestQuizScore ?? null}
          completed={Boolean(progress?.completed)}
          onFinishQuiz={onSaveProgress}
          onOpenSandbox={onOpenSandbox}
        />
      )}

      {tab !== 'guide' && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
          <button
            type="button"
            className="btn"
            onClick={() => {
              const idx = ORDER.indexOf(tab);
              if (idx > 0) setTab(ORDER[idx - 1]);
            }}
          >
            Previous Step
          </button>

          {tab !== 'quiz' ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                const idx = ORDER.indexOf(tab);
                if (idx < ORDER.length - 1) setTab(ORDER[idx + 1]);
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
      )}
    </div>
  );
}
