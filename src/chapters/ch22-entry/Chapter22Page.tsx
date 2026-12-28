import { useState } from 'react';
import { BookOpen, CheckCircle2, CheckSquare, Crosshair } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH22_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH22_QUIZ: QuizQuestion[] = [
  {
    id: 'c22q1',
    prompt: 'What is the main advantage of a Risk Entry (direct Limit at a POI) compared to a Confirmation Entry?',
    options: [
      'Higher fill rate on touch-and-go moves and typically cleaner R:R when it holds',
      'Zero chance of a zone slicing straight through your stop-loss',
      'It requires waiting for three consecutive CHoCH breaks first',
    ],
    correctIndex: 0,
    explanation: 'Risk Entries catch sharp taps without waiting — trading higher stopped-out risk on slicing bars for better fill coverage and entry price.',
  },
  {
    id: 'c22q2',
    prompt: 'What is the main cost of demanding a full Confirmation Entry (POI tap → Sweep → LTF CHoCH → FVG retrace)?',
    options: [
      'Missing fast V-shape moves that leave without pulling back, plus slightly later entry prices',
      'Getting filled on every single losing falling knife',
      'Brokers disabling stop-loss orders on confirmation setups',
    ],
    correctIndex: 0,
    explanation: 'Every extra confirmation filter cuts bad fills AND misses some valid winners.',
  },
  {
    id: 'c22q3',
    prompt: 'Why is picking ONE model and sticking with it across 30–50 Replay trades essential?',
    options: [
      'So your expectancy, win rate, and drawdown stats measure one real rule instead of random switching',
      'Because Risk Entries only work on Mondays',
      'Because switching models lowers broker commissions',
    ],
    correctIndex: 0,
    explanation: 'Consistent rules make journal data trustworthy.',
  },
  {
    id: 'c22q4',
    prompt: 'Which trader behavior is classic "Model Drift"?',
    options: [
      'Tagging Risk vs. Confirmation entries separately in your journal',
      'Taking a Confirmation entry after missing a Risk entry, then switching back after one loss',
      'Testing one model across 40 Replay bars before reviewing',
    ],
    correctIndex: 1,
    explanation: 'Chasing whichever model "would have won on the last candle" guarantees losing to hindsight.',
  },
  {
    id: 'c22q5',
    prompt: 'Which scenario favors passing altogether over forcing either Entry Model?',
    options: [
      'Clear HTF alignment with fresh liquidity sweep and low fees',
      'Choppy Range mid-box right before high-impact news',
      'Post-sweep displacement cleanly inside London/NY Killzone',
    ],
    correctIndex: 1,
    explanation: 'Entry models cannot save poor market context.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter22Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [model, setModel] = useState<'risk' | 'confirm'>('risk');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part VI · Chapter 22
          </div>
          <h1>Entry Models — Risk vs. Confirmation</h1>
          <p className="chapter-lead">
            Compare direct limit entries against sweep + CHoCH confirmation honestly — zero hype, just trade-offs.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Crosshair size={15} /> 1. Model Comparator
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH22_GUIDE} nextLabel="Open 1. Model Comparator" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'Toggle between "Risk Entry" and "Confirmation Entry" and compare all 4 rows honestly.',
              'Decide which ONE fits your temperament better before opening your next 30-trade Replay block.',
            ]}
          />
          <div className="panel panel-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <h3 className="panel-title">Honest Trade-Off Matrix</h3>
              <div className="segmented">
                <button type="button" className={`seg-btn ${model === 'risk' ? 'active' : ''}`} onClick={() => setModel('risk')}>Model A · Risk Entry</button>
                <button type="button" className={`seg-btn ${model === 'confirm' ? 'active' : ''}`} onClick={() => setModel('confirm')}>Model B · Confirmation</button>
              </div>
            </div>

            <div className="calc-summary">
              {model === 'risk' ? (
                <>
                  <div><span>Trigger</span><strong>Limit order directly at fresh OB / FVG</strong></div>
                  <div><span>Fill Rate</span><strong style={{ color: 'var(--bull)' }}>High (catches touch-and-go bounces)</strong></div>
                  <div><span>Falling-Knife Risk</span><strong style={{ color: 'var(--bear)' }}>Higher (zone can slice straight through)</strong></div>
                  <div><span>Skill Needed</span><strong>Strict HTF bias + hard stop discipline</strong></div>
                </>
              ) : (
                <>
                  <div><span>Trigger</span><strong>POI tap → Sweep → LTF CHoCH → FVG retrace</strong></div>
                  <div><span>Fill Rate</span><strong style={{ color: 'var(--accent)' }}>Lower (misses V-shape launches)</strong></div>
                  <div><span>Falling-Knife Risk</span><strong style={{ color: 'var(--bull)' }}>Lower (demands opposing reaction first)</strong></div>
                  <div><span>Skill Needed</span><strong>Patience to let missed moves go calmly</strong></div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 22 Checkpoint Quiz"
          subtitle="Lock in one repeatable execution model"
          questions={CH22_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 23"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
