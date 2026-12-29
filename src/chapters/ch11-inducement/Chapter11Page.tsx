import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, Play, RotateCcw, Target } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH11_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const IDM_STEPS = [
  { title: '1. Strong Bullish BOS Completes', desc: 'Price expands cleanly higher from 100 → 120. Everyone sees the rally and wants to buy the pullback.' },
  { title: '2. First Minor Pause Forms (IDM @ 114)', desc: 'Impatient buyers jump in early at 114 and tuck their stop-loss right beneath at 112.8 — creating a juicy bait pool.' },
  { title: '3. Inducement Swept!', desc: 'Price slices straight through 114, triggers all early stops (IDM taken!), and taps the deeper unmitigated zone at 107.' },
  { title: '4. Real Rally Launches to 128', desc: 'With early stops cleared and the deeper zone filled, patient buyers ride the genuine expansion upward.' },
];

const CH11_QUIZ: QuizQuestion[] = [
  {
    id: 'c11q1',
    prompt: 'In an uptrend pullback, what defines Inducement (IDM)?',
    options: [
      'The major Swing Low at the very bottom of the entire impulse leg',
      'A minor pullback low sitting right above a deeper unmitigated zone that attracts early buyers and stops',
      'A confirmed Break of Structure closing cleanly above the prior Swing High',
      'Any red candle that forms after a bearish CHoCH',
    ],
    correctIndex: 1,
    explanation: 'IDM is the tempting first minor pivot in front of deeper demand/supply — early buyers tuck stops underneath it, often turning into fuel before the real move.',
  },
  {
    id: 'c11q2',
    prompt: 'A textbook bullish zone looks clean after a rally, yet price slices straight through it without bouncing. Which liquidity check is most commonly missed?',
    options: [
      'Whether an unswept IDM pivot sat right below the bullish zone acting as the actual stop-hunt target',
      'Whether the trader used a tight 1-bar fractal lookback instead of a 20-bar lookback',
      'Whether price was already sweeping an HTF weekly low',
    ],
    correctIndex: 0,
    explanation: 'Bullish zones perched immediately above unswept inducement frequently fail as price slices straight through to raid the stops resting below the minor pivot first.',
  },
  {
    id: 'c11q3',
    prompt: 'In a strong runaway trend where price DOES NOT pull back to sweep IDM before breaking the next high, what is the honest takeaway?',
    options: [
      'Every trend must sweep IDM 100% of the time, so the breakout must be a fakeout',
      'Sometimes strong momentum continues without clearing IDM — missing a move beats chasing early entries blindly into traps',
      'Double your risk immediately on the next minor 1-minute dip to catch up',
    ],
    correctIndex: 1,
    explanation: 'SMC rules are filters, not laws of physics. Strong trends occasionally leave zones behind — passing on unconfirmed setups protects capital over dozens of trades.',
  },
  {
    id: 'c11q4',
    prompt: 'Under strict mechanical SMC structure mapping, sweeping the first valid IDM in an uptrend confirms:',
    options: [
      'That the trend has officially reversed bearish (CHoCH)',
      'That the highest candle of the current impulse leg can now be locked in as the valid Swing High',
      'That the previous Swing Low is automatically weak and must break next',
    ],
    correctIndex: 1,
    explanation: 'Until a valid pullback/IDM is taken, price is still inside the active leg and could keep extending higher before forming a true Swing High.',
  },
  {
    id: 'c11q5',
    prompt: 'After a bullish BOS from 100 → 120, minor pullback low A forms at 114 and deeper unmitigated demand B sits at 107. Trader X buys 114 immediately; Trader Y waits for 114 to be swept into 107. What is the key risk trade-off?',
    options: [
      'Trader X gets stopped out when 114 acts as IDM fuel, while Trader Y may occasionally miss a runaway move — trading fewer fills for cleaner R:R',
      'Trader Y gets filled on every single uptrend with zero missed moves or losses',
      'Trader X always has a tighter stop AND higher win rate during pullbacks',
    ],
    correctIndex: 0,
    explanation: 'No entry filter is free: waiting for IDM sweeps reduces liquidity-trap losses and improves R:R, at the cost of occasionally missing shallow momentum rallies.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter11Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [step, setStep] = useState(1);

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part III · Chapter 11
          </div>
          <h1>Inducement (IDM)</h1>
          <p className="chapter-lead">
            Stop entering one pullback too early — watch why impatient buyers become fuel right before the real zone kicks in.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Target size={15} /> 1. IDM Trap Simulator
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH11_GUIDE} nextLabel="Open 1. IDM Trap Simulator" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <>
          <TryThisCard
            steps={[
              'Click "Next Step" from 1 → 4 and watch what happens to the impatient buyer who entered at IDM (114).',
              'Compare where their Stop-Loss sits (112.8) right in front of the shaded Real Demand Zone (107).',
              'Notice the golden rule: let IDM clear FIRST before looking for confirmation at the deeper zone.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Early-Entry Trap vs. Patient Entry</div>
                <div className="panel-sub">Step through an uptrend pullback sequence</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="btn btn-sm btn-primary" onClick={() => setStep((s) => (s < 4 ? s + 1 : 1))}>
                  <Play size={13} /> {step < 4 ? `Next (${step}/4)` : 'Replay'}
                </button>
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => setStep(1)} aria-label="Reset">
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>

            <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 640 240" style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block', maxHeight: 270 }}>
                {/* Deep demand zone */}
                <rect x={44} y={162} width={540} height={32} fill="var(--bull-soft)" stroke="var(--bull-border)" rx={5} />
                <text x={54} y={182} fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">
                  Real Deeper Zone (107) — Institutions Wait Here
                </text>

                {/* Step 1: BOS rally */}
                <polyline points="44,210 156,158 214,68" fill="none" stroke="var(--bull)" strokeWidth={2.8} strokeLinejoin="round" />
                <circle cx={214} cy={68} r={4.5} fill="var(--bull)" />
                <text x={214} y={56} textAnchor="middle" fill="var(--bull)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">High (120)</text>

                {/* Step 2: IDM forms */}
                {step >= 2 && (
                  <>
                    <polyline points="214,68 274,116 322,92" fill="none" stroke="var(--text)" strokeWidth={2.6} strokeLinejoin="round" />
                    <line x1={250} y1={116} x2={445} y2={116} stroke="var(--bear)" strokeWidth={1.6} strokeDasharray="5 4" />
                    <circle cx={274} cy={116} r={5.5} fill="var(--bear)" />
                    <text x={274} y={134} textAnchor="middle" fill="var(--bear)" fontSize="11" fontWeight="700">IDM (Early Trap)</text>
                  </>
                )}

                {/* Step 3: Sweep IDM into real zone */}
                {step >= 3 && (
                  <>
                    <polyline points="322,92 406,174" fill="none" stroke="var(--bear)" strokeWidth={2.8} strokeLinejoin="round" />
                    <circle cx={346} cy={116} r={5} fill="var(--accent)" />
                    <text x={450} y={114} fill="var(--accent)" fontSize="11" fontWeight="700">IDM Swept! Stops Hit</text>
                    <circle cx={406} cy={174} r={6} fill="var(--bull)" />
                  </>
                )}

                {/* Step 4: Real rally */}
                {step >= 4 && (
                  <>
                    <polyline points="406,174 510,82 574,30" fill="none" stroke="var(--bull)" strokeWidth={3} strokeLinejoin="round" />
                    <text x={556} y={20} textAnchor="middle" fill="var(--bull)" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700">
                      Real Expansion ↑
                    </text>
                  </>
                )}
              </svg>
            </div>

            <div style={{ padding: '15px 18px', borderTop: '1px solid var(--border)' }}>
              <strong style={{ fontSize: 14 }}>{IDM_STEPS[step - 1].title}</strong>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{IDM_STEPS[step - 1].desc}</p>
            </div>
          </div>
        </>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 11 Checkpoint Quiz"
          subtitle="Lock down inducement patience before Sweeps vs. Runs"
          questions={CH11_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 12 (Sweeps vs. Runs)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
