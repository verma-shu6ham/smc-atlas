import { useState } from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, CheckSquare } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH19_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const CH19_QUIZ: QuizQuestion[] = [
  {
    id: 'c19q1',
    prompt: 'Why do Stop-Loss orders often fill far worse than planned (−1.8R instead of −1R) during CPI or FOMC announcements?',
    options: [
      'Market makers pull liquidity, spreads explode, and price gaps straight past the stop price before executing',
      'Fixed fractional sizing stops multiplying percentages during news',
      'Only Limit Take-Profit orders suffer negative slippage',
    ],
    correctIndex: 0,
    explanation: 'A Stop-Loss converts into a Market order once triggered — in thin news books, it fills at the next available worse price.',
  },
  {
    id: 'c19q2',
    prompt: 'What is the safest beginner rule around scheduled high-impact ("red-folder") macro news?',
    options: [
      'Guess the number and enter 2 minutes before the release with 2× size',
      'Stay flat from 15 min before until 15–30 min after, waiting for spread normalization and clean displacement',
      'Remove your Stop-Loss so the whip does not shake you out',
    ],
    correctIndex: 1,
    explanation: 'Surviving news beats gambling on coin-flip data prints.',
  },
  {
    id: 'c19q3',
    prompt: 'What is a classic post-news "two-way whip"?',
    options: [
      'Price moving calmly in a narrow 2-tick line for 6 hours',
      'A violent initial spike sweeping one side of liquidity followed by an immediate reversal sweeping the opposite side',
      'Two consecutive identical Doji candles on the weekly chart',
    ],
    correctIndex: 1,
    explanation: 'Thin books get swept in both directions before institutional flow establishes the genuine post-news trend.',
  },
  {
    id: 'c19q4',
    prompt: 'A textbook bullish Order Block sits just below current price, and US CPI prints in 4 minutes. What should you do?',
    options: [
      'Leave the aggressive Limit Buy sitting inside the OB and hope it bounces',
      'Cancel/skip pre-news entries and reassess only AFTER the release volatility cools down',
      'Tighten the stop right inside the candle wick',
    ],
    correctIndex: 1,
    explanation: 'Macro repricing overwhelms isolated intraday zones effortlessly.',
  },
  {
    id: 'c19q5',
    prompt: 'Which market events carry similar gap/whip hazard for NIFTY 50 traders?',
    options: [
      'RBI monetary policy decisions, Union Budget, Election results, and major index-weight earnings',
      'Only weekend cryptocurrency maintenance windows',
      'Standard Tuesday midday trading with zero scheduled releases',
    ],
    correctIndex: 0,
    explanation: 'Every market has its own red-folder calendar — always check events before opening a chart.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter19Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [approach, setApproach] = useState<'pre' | 'post'>('pre');

  const isPre = approach === 'pre';

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part V · Chapter 19
          </div>
          <h1>Economic News &amp; Volatility Events</h1>
          <p className="chapter-lead">
            Understand spread explosions, two-way whips, and gap-filled Stop-Losses before trading near CPI, FOMC, or RBI news.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <AlertTriangle size={15} /> 1. Pre vs. Post-News Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH19_GUIDE} nextLabel="Open 1. Pre vs. Post-News Lab" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'Compare "Enter 2m Before News" vs. "Wait 20m Post-News" — notice the planned −1R stop turning into −1.85R gap slippage on the pre-news spike.',
              'Notice waiting for the whip to clear keeps risk strictly bounded AND reveals which side actually won.',
            ]}
          />
          <div className="panel panel-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <h3 className="panel-title">CPI / FOMC Execution Comparison</h3>
              <div className="segmented">
                <button type="button" className={`seg-btn ${isPre ? 'active' : ''}`} onClick={() => setApproach('pre')}>Enter 2m Pre-News</button>
                <button type="button" className={`seg-btn ${!isPre ? 'active' : ''}`} onClick={() => setApproach('post')}>Wait 20m Post-News</button>
              </div>
            </div>

            <div className="calc-summary">
              {isPre ? (
                <>
                  <div><span>Spread / Depth</span><strong style={{ color: 'var(--bear)' }}>6× wider spread · thin order book</strong></div>
                  <div><span>Planned SL vs. Actual Fill</span><strong style={{ color: 'var(--bear)' }}>−1.0R planned → −1.85R gap slip</strong></div>
                  <div><span>Chart Behavior</span><strong>Two-way whip clears BSL &amp; SSL instantly</strong></div>
                  <div><span>Expected Habit Quality</span><strong style={{ color: 'var(--bear)' }}>Gambling on a coin-flip data print</strong></div>
                </>
              ) : (
                <>
                  <div><span>Spread / Depth</span><strong style={{ color: 'var(--bull)' }}>Normalized spread · restored liquidity</strong></div>
                  <div><span>Planned SL vs. Actual Fill</span><strong style={{ color: 'var(--bull)' }}>Tight tracking near −1.0R max risk</strong></div>
                  <div><span>Chart Behavior</span><strong>Clear post-news displacement + clean invalidation</strong></div>
                  <div><span>Expected Habit Quality</span><strong style={{ color: 'var(--bull)' }}>Calm, repeatable institutional execution</strong></div>
                </>
              )}
            </div>
          </div>

          <div className="panel" style={{ overflowX: 'auto' }}>
            <div className="panel-header">
              <div>
                <h3 className="panel-title">Key Red-Folder Release Times (ET · UTC · IST)</h3>
                <p className="panel-sub">US releases shift 1 hr earlier in IST during EDT (summer) vs. EST (winter)</p>
              </div>
            </div>
            <table className="data-table" style={{ minWidth: 540 }}>
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Local Time</th>
                  <th>Summer (EDT)</th>
                  <th>Winter (EST)</th>
                </tr>
              </thead>
              <tbody className="mono" style={{ fontSize: 12 }}>
                <tr>
                  <td style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}>US CPI (BLS)</td>
                  <td>08:30 AM ET</td>
                  <td>12:30 UTC · 18:00 IST</td>
                  <td>13:30 UTC · 19:00 IST</td>
                </tr>
                <tr>
                  <td style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}>US NFP (1st Fri, BLS)</td>
                  <td>08:30 AM ET</td>
                  <td>12:30 UTC · 18:00 IST</td>
                  <td>13:30 UTC · 19:00 IST</td>
                </tr>
                <tr>
                  <td style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}>FOMC Decision (Fed)</td>
                  <td>02:00 PM ET (+30m PC)</td>
                  <td>18:00 UTC · 23:30 IST</td>
                  <td>19:00 UTC · 00:30 IST +1d</td>
                </tr>
                <tr>
                  <td style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}>RBI MPC (India)</td>
                  <td>10:00 AM IST</td>
                  <td>04:30 UTC · 10:00 IST</td>
                  <td>04:30 UTC · 10:00 IST</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 19 Checkpoint Quiz"
          subtitle="Lock in your red-folder risk rules"
          questions={CH19_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 20 (MTF)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
