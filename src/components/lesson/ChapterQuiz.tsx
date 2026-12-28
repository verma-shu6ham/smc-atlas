import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';

const PASS_RATIO = 0.8;

interface Props {
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  progress?: ChapterProgress;
  nextLabel: string;
  onFinish: (score: number, total: number, drillsPassed: number) => void;
  onNext: () => void;
  drillsPassed?: number;
}

export function ChapterQuiz({
  title,
  subtitle,
  questions,
  progress,
  nextLabel,
  onFinish,
  onNext,
  drillsPassed = 0,
}: Props) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce((sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
  const passNeeded = Math.ceil(questions.length * PASS_RATIO);
  const passed = score >= passNeeded;
  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  return (
    <div className="panel panel-pad">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <div>
          <h3 className="panel-title">{title}</h3>
          <p className="panel-sub">{subtitle} · Score <strong>{passNeeded}/{questions.length} (80%)</strong> to mark complete</p>
        </div>
        {progress?.completed ? (
          <span className="pill pill-live">
            <CheckCircle2 size={13} /> Passed · Best {progress.bestQuizScore}/{questions.length}
          </span>
        ) : progress?.bestQuizScore !== null && progress?.bestQuizScore !== undefined ? (
          <span className="pill pill-warn mono">
            Best so far: {progress.bestQuizScore}/{questions.length}
          </span>
        ) : null}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctIndex;
          return (
            <div key={q.id} style={{ paddingBottom: 18, borderBottom: qIdx < questions.length - 1 ? '1px solid var(--border)' : 'none' }}>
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
                  } else if (picked === optIdx) {
                    cls += ' selected';
                  }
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
          <button
            type="button"
            className="btn btn-primary"
            disabled={!allAnswered}
            onClick={() => {
              setSubmitted(true);
              onFinish(score, questions.length, drillsPassed);
            }}
          >
            Submit & Grade ({passNeeded}/{questions.length} to Pass)
          </button>
        ) : (
          <>
            <span className={`pill ${passed ? 'pill-live' : 'pill-bear'}`}>
              Score: <strong className="mono">{score}/{questions.length}</strong> · {passed ? 'Passed!' : `Need ${passNeeded}/${questions.length}`}
            </span>
            <button type="button" className="btn" onClick={() => { setAnswers({}); setSubmitted(false); }}>
              <RotateCcw size={13} /> Retake Quiz
            </button>
            {passed && (
              <button type="button" className="btn btn-primary" onClick={onNext}>
                {nextLabel} <ArrowRight size={14} />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
