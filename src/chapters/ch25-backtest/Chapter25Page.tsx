import { useState } from 'react';
import { BarChart3, BookOpen, CheckCircle2, CheckSquare } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import type { ChapterProgress, PaperTrade, QuizQuestion } from '../../types/curriculum';
import { CH25_GUIDE } from './guide';
import { BacktestStatsLab } from './BacktestStatsLab';

type Tab = 'guide' | 'lab' | 'quiz';

const CH25_QUIZ: QuizQuestion[] = [
  {
    id: 'c25q1',
    prompt: 'You test a sweep rule on 7 Replay trades and win 5 (+9R net). What is the most intellectually honest conclusion?',
    options: [
      'You discovered a permanent 71% win-rate edge and can scale up immediately',
      'Seven trades is far too small — normal variance can easily produce 5/7 wins even with zero edge',
      'Stop testing immediately so you do not dilute your win rate',
    ],
    correctIndex: 1,
    explanation: 'Statistical noise dominates tiny samples. Log 30–50+ executed trades across different regimes before trusting expectancy.',
  },
  {
    id: 'c25q2',
    prompt: 'Gross profits across 40 trades equal +24R and gross losses equal −16R. What is the Profit Factor?',
    options: ['0.67', '1.50', '8.00'],
    correctIndex: 1,
    explanation: 'Profit Factor = Gross Win R ÷ |Gross Loss R| = 24 ÷ 16 = 1.50.',
  },
  {
    id: 'c25q3',
    prompt: 'Why is scrolling backward across a fully completed chart a terrible way to backtest SMC setups?',
    options: [
      'Historical candles change their OHLC prices after midnight UTC',
      'Hindsight bias makes you skip messy failing setups and only "see" the winners that already worked',
      'Chart replays always produce worse R:R than scrolling manually',
    ],
    correctIndex: 1,
    explanation: 'When you can see the right side of the chart, your brain cherry-picks winners. Blind bar-by-bar Replay forces honest decisions.',
  },
  {
    id: 'c25q4',
    prompt: 'Your breakdown table shows +14R in Clean Trend and −9R in Choppy Range across 40 trades. What does this reveal?',
    options: [
      'You should trade both regimes identically because averaging fixes drawdown',
      'Adding a regime filter (passing during choppy overlapping bars) may dramatically improve net expectancy',
      'You should delete the losing Choppy Range trades from your journal to improve Profit Factor',
    ],
    correctIndex: 1,
    explanation: 'Never delete real losing trades — instead use regime tags to discover where your rule actually works and where passing wins.',
  },
  {
    id: 'c25q5',
    prompt: 'Why should "No Trade (Pass)" logs be kept separate from Win Rate?',
    options: [
      'Because passing risks 0R and stays flat — mixing passes into Win Rate artificially shrinks both win% and loss%',
      'Because passes count as automatic −1R losses in brokerage statements',
      'Because disciplined traders should never skip choppy setups',
    ],
    correctIndex: 0,
    explanation: 'Win Rate and Avg R measure executed capital risk. Track Pass count separately as a measure of discipline.',
  },
];

interface Props {
  trades: PaperTrade[];
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function Chapter25Page({ trades, progress, onSaveProgress, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part VI · Chapter 25 (Prioritized Early)
          </div>
          <h1>Backtesting, Journaling &amp; Honest Sample Stats</h1>
          <p className="chapter-lead">
            Inspect Profit Factor, Max Drawdown, and Equity Curve across setups, symbols, and market regimes — straight from your Replay journal.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <BarChart3 size={15} /> 1. Edge Dashboard
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH25_GUIDE} nextLabel="Open 1. Edge Dashboard" onStartLab={() => setTab('lab')} />}
      {tab === 'lab' && <BacktestStatsLab trades={trades} onOpenSandbox={onOpenSandbox} />}
      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 25 Checkpoint Quiz"
          subtitle="Prove you can read backtest data without hindsight illusions"
          questions={CH25_QUIZ}
          progress={progress}
          nextLabel="Open Chart Sandbox"
          onFinish={onSaveProgress}
          onNext={onOpenSandbox}
        />
      )}
    </div>
  );
}
