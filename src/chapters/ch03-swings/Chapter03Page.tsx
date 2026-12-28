import { useState } from 'react';
import { Activity, ArrowRight, BookOpen, CheckCircle2, CheckSquare, Compass, TrendingUp } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress } from '../../types/curriculum';
import { CH03_GUIDE } from './guide';
import { SwingRuleLab } from './SwingRuleLab';
import { ImpulsePullbackLab } from './ImpulsePullbackLab';
import { MarketPhases } from './MarketPhases';
import { Ch03DrillAndQuiz } from './Ch03DrillAndQuiz';

type Tab = 'guide' | 'swings' | 'impulse' | 'phases' | 'quiz';
const ORDER: Tab[] = ['guide', 'swings', 'impulse', 'phases', 'quiz'];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function Chapter03Page({ progress, onSaveProgress, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part I · Chapter 03
          </div>
          <h1>Swings, Impulses, Pullbacks & Market Phases</h1>
          <p className="chapter-lead">
            Read the 3-minute wave & fractal guide first — then test the rule interactively and tie all of Part I together.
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
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} />
          0. Read First
        </button>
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

      {tab === 'guide' && (
        <ChapterGuide content={CH03_GUIDE} nextLabel="Open 1. Swing Rule Lab" onStartLab={() => setTab('swings')} />
      )}
      {tab === 'swings' && (
        <>
          <TryThisCard
            steps={[
              'Slide Lookback down to 1 (3-bar rule) — notice how many tiny noise swings suddenly appear.',
              'Slide it back up to 2 or 3 — watch the noise disappear and only major turning points remain.',
              'Tap "HH / HL Preview" to see each new High/Low automatically compared against the prior one.',
            ]}
          />
          <SwingRuleLab />
        </>
      )}
      {tab === 'impulse' && (
        <>
          <TryThisCard
            steps={[
              'Compare "Speed/bar" and "Overlap %" between Impulse Up (5.05 / 19%) vs. Pullback (1.00 / 71%).',
              'Switch to "Bearish Trend" — notice the exact same contrast flips downward.',
              'Rule of thumb: trade in the direction of the faster, cleaner, low-overlap leg.',
            ]}
          />
          <ImpulsePullbackLab />
        </>
      )}
      {tab === 'phases' && <MarketPhases />}
      {tab === 'quiz' && (
        <Ch03DrillAndQuiz
          bestQuizScore={progress?.bestQuizScore ?? null}
          completed={Boolean(progress?.completed)}
          onFinishQuiz={onSaveProgress}
          onOpenSandbox={onOpenSandbox}
        />
      )}

      {tab !== 'guide' && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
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
