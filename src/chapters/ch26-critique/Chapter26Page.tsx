import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, Scale } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH26_GUIDE } from './guide';
import { BaselineCompareLab } from './BaselineCompareLab';

type Tab = 'guide' | 'lab' | 'quiz';

const CH26_QUIZ: QuizQuestion[] = [
  {
    id: 'c26q1',
    prompt: 'What is the purpose of testing your SMC rule side by side against a Random Coin-Flip with the exact same R:R and fees?',
    options: [
      'To prove trading is impossible',
      'To check honestly whether your entry rule actually beats chance and covers real transaction costs',
      'To find the exact coin-flip seed that predicts tomorrow’s BTC close',
    ],
    correctIndex: 1,
    explanation: 'If a complex rule cannot reliably beat simple random entries or a 20-bar breakout across large samples, complexity is only creating an illusion of edge.',
  },
  {
    id: 'c26q2',
    prompt: 'A trader blames every losing setup on "oh, it actually needed to sweep the deeper low first" while counting every winner as pure skill. What bias is this?',
    options: ['Fixed fractional risk', 'Unfalsifiable hindsight / "everything is liquidity" bias', 'Positive expectancy'],
    correctIndex: 1,
    explanation: 'If rules bend to explain away every loss, you never measure whether the rule works before the fact.',
  },
  {
    id: 'c26q3',
    prompt: 'In the SMC vs. Baseline lab, you tweak Target R:R and fee assumptions repeatedly until past BTC bars look amazing. What risk did you just create?',
    options: ['Zero drawdown permanently', 'Overfitting to past noise that often collapses on unseen future candles', 'Eliminating bid/ask spreads'],
    correctIndex: 1,
    explanation: 'Keep rules simple and verify them on out-of-sample data across different market regimes.',
  },
  {
    id: 'c26q4',
    prompt: 'Why does a 1-page personal playbook beat juggling 15 overlapping SMC indicators?',
    options: [
      'Fewer, objective rules cut hesitation, speed up honest journaling, and keep sample statistics clean',
      'Simple charts hide losing trades better',
      'Only 1-page playbooks bypass brokerage commissions',
    ],
    correctIndex: 0,
    explanation: 'Clarity beats complexity: 1 HTF rule + 1 liquidity rule + 1 POI/trigger + strict 0.5%–1% risk.',
  },
  {
    id: 'c26q5',
    prompt: 'On a 240-bar snapshot, the Random Coin-Flip beats both SMC Sweeps and Breakouts. What does that honestly teach?',
    options: [
      'Flipping coins is a guaranteed profitable strategy forever',
      'Small samples are dominated by short-term variance — never draw permanent conclusions from one tiny chart slice',
      'Stop-losses should be removed immediately',
    ],
    correctIndex: 1,
    explanation: 'Short samples can mislead in either direction — demand larger samples and honest out-of-sample testing.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function Chapter26Page({ progress, onSaveProgress, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part VI · Chapter 26
          </div>
          <h1>Honest Critique &amp; Your 1-Page Playbook</h1>
          <p className="chapter-lead">
            Put SMC side by side against dumb Breakouts and Random Coin-Flips on the exact same fees and R:R — zero hindsight excuses.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Scale size={15} /> 1. SMC vs. Baseline
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH26_GUIDE} nextLabel="Open 1. SMC vs. Baseline" onStartLab={() => setTab('lab')} />}
      {tab === 'lab' && <BaselineCompareLab />}
      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 26 Checkpoint Quiz"
          subtitle="Prove you can critique SMC honestly without fooling yourself"
          questions={CH26_QUIZ}
          progress={progress}
          nextLabel="Open Chart Sandbox"
          onFinish={onSaveProgress}
          onNext={onOpenSandbox}
        />
      )}
    </div>
  );
}
