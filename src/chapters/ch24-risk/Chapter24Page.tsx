import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, Calculator } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH24_GUIDE } from './guide';
import { RiskSimulatorLab } from './RiskSimulatorLab';

type Tab = 'guide' | 'lab' | 'quiz';

const CH24_QUIZ: QuizQuestion[] = [
  {
    id: 'c24q1',
    prompt: 'System A wins 75% of trades at +0.3R (loses −1R). System B wins 40% of trades at +3.0R (loses −1R). Ignoring fees, which system actually grows an account?',
    options: [
      'System A — higher win rate always produces higher long-term expectancy',
      'System B — expectancy is +0.60R vs. System A’s −0.025R per trade',
      'Both break even at exactly 0.00R over 100 trades',
    ],
    correctIndex: 1,
    explanation: 'A: (0.75 × 0.3) − (0.25 × 1) = −0.025R. B: (0.40 × 3.0) − (0.60 × 1) = +0.60R. Win rate alone hides payoff asymmetry.',
  },
  {
    id: 'c24q2',
    prompt: 'After a painful −50% drawdown on a trading account, what percentage gain on the remaining capital is required just to return to break-even?',
    options: ['+50%', '+75%', '+100%'],
    correctIndex: 2,
    explanation: 'Dropping from 100 to 50 loses 50%. Getting from 50 back to 100 requires doubling your remaining money (+100%).',
  },
  {
    id: 'c24q3',
    prompt: 'Two setups risk the exact same 1% (₹1,000) on a ₹1,00,000 account. Setup X has a 1.5% stop distance; Setup Y has a 0.15% stop distance. With identical 6 bps round-trip fees, what happens?',
    options: [
      'Setup Y pays 10× more Fee Drag (in R) because fixed-dollar risk forces a 10× larger position size',
      'Both setups pay identical Fee Drag in R since risk % is the same',
      'Setup X pays more fees because wider stops trigger more commissions',
    ],
    correctIndex: 0,
    explanation: 'Tighter stops demand much larger notional position size to risk 1R — turning tiny fees/spreads into a huge R-multiple drag.',
  },
  {
    id: 'c24q4',
    prompt: 'Why can risking 5% per trade destroy an account even when you have a genuinely profitable +0.35R strategy?',
    options: [
      'Position sizing stops working once account equity rises above break-even',
      'Normal variance produces 8–10 loss streaks that inflict −35% to −40% drawdowns, triggering tilt and steep recovery math',
      'Exchanges charge higher fee percentages strictly at 5% risk',
    ],
    correctIndex: 1,
    explanation: 'Positive expectancy never removes losing streaks. Over-betting turns survivable variance into account-breaking drawdowns.',
  },
  {
    id: 'c24q5',
    prompt: 'What is the break-even Win Rate (before fees) for a strict 1:2 Risk-to-Reward strategy?',
    options: ['50%', '33.3%', '25%'],
    correctIndex: 1,
    explanation: 'Break-even WR = 1 ÷ (1 + Reward R) = 1 ÷ 3 = 33.3%. Once fees are included, you need slightly higher than 33.3%.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter24Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part VI · Chapter 24 (Prioritized Early)
          </div>
          <h1>Risk Management, Position Sizing &amp; Expectancy</h1>
          <p className="chapter-lead">
            Simulate 100 random equity paths, test 10-loss streaks, and measure real Fee Drag before putting capital behind any SMC pattern.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Calculator size={15} /> 1. Risk &amp; Monte Carlo
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH24_GUIDE} nextLabel="Open 1. Risk & Monte Carlo" onStartLab={() => setTab('lab')} />}
      {tab === 'lab' && <RiskSimulatorLab />}
      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 24 Checkpoint Quiz"
          subtitle="Verify your expectancy, fee-drag, and drawdown math"
          questions={CH24_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 25"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
