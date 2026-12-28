import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Layers, Scale, ShieldAlert, CheckSquare } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress } from '../../types/curriculum';
import { CH02_GUIDE } from './guide';
import { CH02_QUIZ } from './data';
import { OrderBookLab } from './OrderBookLab';
import { StopCascadeLab } from './StopCascadeLab';
import { MythsAndRules } from './MythsAndRules';

type Tab = 'guide' | 'book' | 'stops' | 'myths' | 'quiz';
const ORDER: Tab[] = ['guide', 'book', 'stops', 'myths', 'quiz'];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter02Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = CH02_QUIZ.reduce((sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
  const allAnswered = CH02_QUIZ.every((q) => answers[q.id] !== undefined);

  const submitQuiz = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    onSaveProgress(score, CH02_QUIZ.length, 0);
  };

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part I · Chapter 02
          </div>
          <h1>How Markets Actually Execute Orders</h1>
          <p className="chapter-lead">
            Understand <em>why</em> price jumps and why stop-losses fuel sharp wicks — start with the 3-minute street-market guide before opening the Order Book simulator.
          </p>
        </div>

        {progress?.completed && (
          <span className="pill pill-live">
            <CheckCircle2 size={13} />
            Completed
          </span>
        )}
      </header>

      <nav className="tab-strip" role="tablist" aria-label="Chapter 2 sections">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} />
          0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'book'} className={`tab-btn ${tab === 'book' ? 'active' : ''}`} onClick={() => setTab('book')}>
          <Layers size={15} />
          1. Order Book Lab
        </button>
        <button type="button" role="tab" aria-selected={tab === 'stops'} className={`tab-btn ${tab === 'stops' ? 'active' : ''}`} onClick={() => setTab('stops')}>
          <ShieldAlert size={15} />
          2. Stop Cascade
        </button>
        <button type="button" role="tab" aria-selected={tab === 'myths'} className={`tab-btn ${tab === 'myths' ? 'active' : ''}`} onClick={() => setTab('myths')}>
          <Scale size={15} />
          3. Myths vs. Reality
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} />
          4. Quiz
        </button>
      </nav>

      {tab === 'guide' && (
        <ChapterGuide content={CH02_GUIDE} nextLabel="Open 1. Order Book Lab" onStartLab={() => setTab('book')} />
      )}
      {tab === 'book' && (
        <>
          <TryThisCard
            steps={[
              'Keep "Deep (Major)" selected and tap "Market Buy 50" — note the Spread and how many levels got eaten.',
              'Now switch to "Thin (Illiquid)", drag Order Size to 80, and tap "Market Buy 80" — watch Slippage spike!',
              'Tap "+ Limit Buy (30)" — notice it sits patiently in the green Bids without jumping the price immediately.',
            ]}
          />
          <OrderBookLab />
        </>
      )}
      {tab === 'stops' && (
        <>
          <TryThisCard
            steps={[
              'On "Long Stops (SSL)", tap Next through steps 1 → 4 and watch red dots turn into a forced selling wick.',
              'Pay attention to Step 4: the giant green Limit BUY absorbed all forced sellers and snapped price back up.',
              'Switch to "Short Stops (BSL)" to see the exact mirror image above resistance.',
            ]}
          />
          <StopCascadeLab />
        </>
      )}
      {tab === 'myths' && <MythsAndRules />}
      {tab === 'quiz' && (
        <div className="panel panel-pad">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 18 }}>
            <div>
              <h3 className="panel-title">Chapter 2 Checkpoint Quiz</h3>
              <p className="panel-sub">Lock down order execution mechanics · Score <strong>4/5 (80%)</strong> to mark complete</p>
            </div>
            {progress?.completed && progress.bestQuizScore !== null ? (
              <span className="pill pill-live">
                <CheckCircle2 size={13} /> Passed · Best {progress.bestQuizScore}/{CH02_QUIZ.length}
              </span>
            ) : progress?.bestQuizScore !== null && progress?.bestQuizScore !== undefined ? (
              <span className="pill pill-warn mono">
                Best so far: {progress.bestQuizScore}/{CH02_QUIZ.length}
              </span>
            ) : null}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {CH02_QUIZ.map((q, qIdx) => {
              const picked = answers[q.id];
              const isCorrect = picked === q.correctIndex;
              return (
                <div key={q.id} style={{ paddingBottom: 18, borderBottom: qIdx < CH02_QUIZ.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>
                    <span className="mono" style={{ color: 'var(--accent)', marginRight: 8 }}>Q{qIdx + 1}.</span>
                    {q.prompt}
                  </div>
                  <div className="option-list">
                    {q.options.map((opt, optIdx) => {
                      let cls = 'option-btn';
                      if (submitted) {
                        if (optIdx === q.correctIndex) cls += ' correct';
                        else if (picked === optIdx) cls += ' wrong';
                      } else if (picked === optIdx) cls += ' selected';
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={cls}
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        >
                          <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)', width: 18 }}>
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div className={`feedback-line ${isCorrect ? 'ok' : 'err'}`}>
                      <strong>{isCorrect ? 'Correct: ' : 'Review: '}</strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 18 }}>
            {!submitted ? (
              <button type="button" className="btn btn-primary" disabled={!allAnswered} onClick={submitQuiz}>
                Submit &amp; Grade (4/5 to Pass)
              </button>
            ) : (
              <>
                <span className={`pill ${score >= 4 ? 'pill-live' : 'pill-bear'}`}>
                  Score: <strong className="mono">{score}/{CH02_QUIZ.length}</strong> · {score >= 4 ? 'Passed!' : 'Need 4/5'}
                </span>
                <button type="button" className="btn" onClick={() => { setAnswers({}); setSubmitted(false); }}>
                  Retake Quiz
                </button>
                {score >= 4 && (
                  <button type="button" className="btn btn-primary" onClick={onNextChapter}>
                    Continue to Chapter 3 <ArrowRight size={14} />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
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
          ) : progress?.completed ? (
            <button type="button" className="btn btn-primary" onClick={onNextChapter}>
              Go to Chapter 3 <ArrowRight size={14} />
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
