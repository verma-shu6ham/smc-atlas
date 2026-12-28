import { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { CH03_DRILLS, CH03_QUIZ } from './data';

interface Props {
  bestQuizScore: number | null;
  completed: boolean;
  onFinishQuiz: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function Ch03DrillAndQuiz({ bestQuizScore, completed, onFinishQuiz, onOpenSandbox }: Props) {
  const [drillIdx, setDrillIdx] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [passedDrills, setPassedDrills] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const drill = CH03_DRILLS[drillIdx];
  const minP = Math.min(...drill.candles.map((c) => c.low)) - 1.5;
  const maxP = Math.max(...drill.candles.map((c) => c.high)) + 1.5;
  const W = 580;
  const H = 208;
  const STEP_X = (W - 56) / drill.candles.length;
  const y = (p: number) => 18 + ((maxP - p) / (maxP - minP)) * (H - 46);

  const pickCandle = (idx: number) => {
    setChoice(idx);
    if (idx === drill.correctIndex) {
      setPassedDrills((prev) => ({ ...prev, [drill.id]: true }));
    }
  };

  const score = CH03_QUIZ.reduce((s, q) => s + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
  const allAnswered = CH03_QUIZ.every((q) => answers[q.id] !== undefined);
  const drillPassCount = Object.keys(passedDrills).length;

  return (
    <div className="quiz-stack">
      <div className="panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">{drill.title}</div>
            <div className="panel-sub">{drill.prompt}</div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span className="pill mono">Drills {drillPassCount}/{CH03_DRILLS.length}</span>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setChoice(null);
                setDrillIdx((i) => (i + 1) % CH03_DRILLS.length);
              }}
            >
              Next Drill <ArrowRight size={13} />
            </button>
          </div>
        </div>

        <div style={{ padding: '12px 16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: 440, height: 'auto', display: 'block', maxHeight: 230 }}>
            {drill.candles.map((c, idx) => {
              const x = 28 + STEP_X * (idx + 0.5);
              const col = c.close >= c.open ? 'var(--bull)' : 'var(--bear)';
              const top = y(Math.max(c.open, c.close));
              const bot = y(Math.min(c.open, c.close));
              const isOk = choice !== null && idx === drill.correctIndex;
              const isErr = choice === idx && idx !== drill.correctIndex;

              return (
                <g
                  key={c.time}
                  role="button"
                  tabIndex={0}
                  aria-label={`Candle ${idx + 1}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => pickCandle(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') pickCandle(idx);
                  }}
                >
                  <rect
                    x={x - STEP_X * 0.44}
                    y={8}
                    width={STEP_X * 0.88}
                    height={H - 20}
                    rx={6}
                    fill={isOk ? 'var(--bull-soft)' : isErr ? 'var(--bear-soft)' : 'transparent'}
                    stroke={isOk ? 'var(--bull)' : isErr ? 'var(--bear)' : 'transparent'}
                    strokeWidth={1.5}
                  />
                  <line x1={x} y1={y(c.high)} x2={x} y2={y(c.low)} stroke={col} strokeWidth={2.2} />
                  <rect x={x - STEP_X * 0.24} y={top} width={STEP_X * 0.48} height={Math.max(3, bot - top)} fill={col} rx={2.5} />
                  <text x={x} y={H - 12} textAnchor="middle" fill={isOk ? 'var(--bull)' : isErr ? 'var(--bear)' : 'var(--text-muted)'} fontSize="11" fontFamily="var(--font-mono)">
                    #{idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ padding: '12px 18px', borderTop: '1px solid var(--border)' }}>
          {choice === null ? (
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Tap directly on a candle above to identify the swing pivot.</p>
          ) : choice === drill.correctIndex ? (
            <div className="feedback-line ok" style={{ marginTop: 0, display: 'flex', gap: 8 }}>
              <CheckCircle2 size={16} style={{ color: 'var(--bull)', flexShrink: 0 }} />
              <span><strong>Correct!</strong> {drill.explanation}</span>
            </div>
          ) : (
            <div className="feedback-line err" style={{ marginTop: 0, display: 'flex', gap: 8 }}>
              <XCircle size={16} style={{ color: 'var(--bear)', flexShrink: 0 }} />
              <span><strong>Not quite (#{choice + 1}).</strong> Look at #{drill.correctIndex + 1}: {drill.explanation}</span>
            </div>
          )}
        </div>
      </div>

      <div className="panel panel-pad">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 18 }}>
          <div>
            <h3 className="panel-title">Chapter 3 Checkpoint Quiz</h3>
            <p className="panel-sub">Score <strong>4/5 (80%)</strong> to complete Part I — then test Swings live in the Chart Sandbox</p>
          </div>
          {completed && bestQuizScore !== null ? (
            <span className="pill pill-live">
              <CheckCircle2 size={13} /> Passed · Best {bestQuizScore}/{CH03_QUIZ.length}
            </span>
          ) : bestQuizScore !== null ? (
            <span className="pill pill-warn mono">
              Best so far: {bestQuizScore}/{CH03_QUIZ.length}
            </span>
          ) : null}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {CH03_QUIZ.map((q, qIdx) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div key={q.id} style={{ paddingBottom: 18, borderBottom: qIdx < CH03_QUIZ.length - 1 ? '1px solid var(--border)' : 'none' }}>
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
            <button
              type="button"
              className="btn btn-primary"
              disabled={!allAnswered}
              onClick={() => {
                setSubmitted(true);
                onFinishQuiz(score, CH03_QUIZ.length, drillPassCount);
              }}
            >
              Submit &amp; Grade (4/5 to Pass)
            </button>
          ) : (
            <>
              <span className={`pill ${score >= 4 ? 'pill-live' : 'pill-bear'}`}>
                Score: <strong className="mono">{score}/{CH03_QUIZ.length}</strong> · {score >= 4 ? 'Passed!' : 'Need 4/5'}
              </span>
              <button type="button" className="btn" onClick={() => { setAnswers({}); setSubmitted(false); }}>
                Retake Quiz
              </button>
              {score >= 4 && (
                <button type="button" className="btn btn-primary" onClick={onOpenSandbox}>
                  Test Swings on Live Chart <ArrowRight size={14} />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
