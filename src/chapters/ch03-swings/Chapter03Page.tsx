import { useState } from 'react';
import { Activity, ArrowRight, CheckCircle2, CheckSquare, Compass, TrendingUp } from 'lucide-react';
import type { ChapterProgress } from '../../types/curriculum';
import { SwingRuleLab } from './SwingRuleLab';
import { ImpulsePullbackLab } from './ImpulsePullbackLab';
import { MarketPhases } from './MarketPhases';
import { Ch03DrillAndQuiz } from './Ch03DrillAndQuiz';

type Tab = 'swings' | 'impulse' | 'phases' | 'quiz';

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function Chapter03Page({ progress, onSaveProgress, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('swings');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part I · Chapter 03
          </div>
          <h1>Swings, Impulses, Pullbacks & Market Phases</h1>
          <p className="chapter-lead">
            Replace guesswork with an objective fractal swing rule — and turn on the new <strong>Ch. 3 Swing Highs & Lows</strong> detector live in the Chart Sandbox.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && (
            <span className="pill pill-live">
              <CheckCircle2 size={13} /> Completed
            </span>
          )}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try Swings Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist" aria-label="Chapter 3 sections">
        <button type="button" role="tab" aria-selected={tab === 'swings'} className={`tab-btn ${tab === 'swings' ? 'active' : ''}`} onClick={() => setTab('swings')}>
          <Activity size={15} />
          1. Swing Rule Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'impulse'} className={`tab-btn ${tab === 'impulse' ? 'active' : ''}`} onClick={() => setTab('impulse')}>
          <TrendingUp size={15} />
          2. Impulse vs. Pullback
        </button>
        <button type="button" role="tab" aria-selected={tab === 'phases'} className={`tab-btn ${tab === 'phases' ? 'active' : ''}`} onClick={() => setTab('phases')}>
          <Compass size={15} />
          3. Market Phases
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} />
          4. Drill & Quiz
        </button>
      </nav>

      {tab === 'swings' && <SwingRuleLab />}
      {tab === 'impulse' && <ImpulsePullbackLab />}
      {tab === 'phases' && <MarketPhases />}
      {tab === 'quiz' && (
        <Ch03DrillAndQuiz
          bestQuizScore={progress?.bestQuizScore ?? null}
          completed={Boolean(progress?.completed)}
          onFinishQuiz={onSaveProgress}
          onOpenSandbox={onOpenSandbox}
        />
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
        <button
          type="button"
          className="btn"
          disabled={tab === 'swings'}
          onClick={() => {
            const order: Tab[] = ['swings', 'impulse', 'phases', 'quiz'];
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
              const order: Tab[] = ['swings', 'impulse', 'phases', 'quiz'];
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
