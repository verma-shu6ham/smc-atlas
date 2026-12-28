import { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, Scale, ShieldAlert, CheckSquare } from 'lucide-react';
import type { ChapterProgress } from '../../types/curriculum';
import { CH02_QUIZ } from './data';
import { OrderBookLab } from './OrderBookLab';
import { StopCascadeLab } from './StopCascadeLab';
import { MythsAndRules } from './MythsAndRules';

type Tab = 'book' | 'stops' | 'myths' | 'quiz';

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
}

export function Chapter02Page({ progress, onSaveProgress, onNextChapter }: Props) {
  const [tab, setTab] = useState<Tab>('book');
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
            Before learning liquidity sweeps in Part III, understand <em>why</em> price jumps: Market, Limit, and Stop orders interacting inside a real order book.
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

      {tab === 'book' && <OrderBookLab />}
      {tab === 'stops' && <StopCascadeLab />}
      {tab === 'myths' && <MythsAndRules />}
      {tab === 'quiz' && (
        <div className="panel panel-pad">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 18 }}>
            <div>
              <h3 className="panel-title">Chapter 2 Checkpoint Quiz</h3>
              <p className="panel-sub">Lock down order execution mechanics before moving to Swings</p>
            </div>
            {progress?.completed && progress.bestQuizScore !== null && (
              <span className="pill pill-live">
                <CheckCircle2 size={13} /> Best {progress.bestQuizScore}/{CH02_QUIZ.length}
              </span>
            )}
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

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            {!submitted ? (
              <button type="button" className="btn btn-primary" disabled={!allAnswered} onClick={submitQuiz}>
                Check Answers & Save Progress
              </button>
            ) : (
              <>
                <span className={`pill ${score >= 4 ? 'pill-live' : 'pill-warn'}`}>
                  Score: <strong className="mono">{score}/{CH02_QUIZ.length}</strong>
                </span>
                <button type="button" className="btn" onClick={() => { setAnswers({}); setSubmitted(false); }}>
                  Retake Quiz
                </button>
                <button type="button" className="btn btn-primary" onClick={onNextChapter}>
                  Continue to Chapter 3 <ArrowRight size={14} />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
        <button
          type="button"
          className="btn"
          disabled={tab === 'book'}
          onClick={() => {
            const order: Tab[] = ['book', 'stops', 'myths', 'quiz'];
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
              const order: Tab[] = ['book', 'stops', 'myths', 'quiz'];
              const idx = order.indexOf(tab);
              if (idx < order.length - 1) setTab(order[idx + 1]);
            }}
          >
            Next Step <ArrowRight size={14} />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={onNextChapter}>
            Go to Chapter 3 <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
