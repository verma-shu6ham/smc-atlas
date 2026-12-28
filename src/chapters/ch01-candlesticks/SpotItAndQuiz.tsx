import { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { CH01_QUIZ, SPOT_DRILLS } from './data';

interface Props {
  bestQuizScore: number | null;
  completed: boolean;
  onFinishQuiz: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function SpotItAndQuiz({ bestQuizScore, completed, onFinishQuiz, onOpenSandbox }: Props) {
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillChoice, setDrillChoice] = useState<number | null>(null);
  const [passedDrills, setPassedDrills] = useState<Record<string, boolean>>({});

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const drill = SPOT_DRILLS[drillIdx];
  const minP = Math.min(...drill.candles.map((c) => c.low)) - 1.5;
  const maxP = Math.max(...drill.candles.map((c) => c.high)) + 1.5;
  const W = 600;
  const H = 215;
  const STEP_X = (W - 56) / drill.candles.length;
  const y = (p: number) => 20 + ((maxP - p) / (maxP - minP)) * (H - 50);

  const handlePickCandle = (idx: number) => {
    setDrillChoice(idx);
    if (idx === drill.correctIndex) {
      setPassedDrills((prev) => ({ ...prev, [drill.id]: true }));
    }
  };

  const nextDrill = () => {
    setDrillChoice(null);
    setDrillIdx((i) => (i + 1) % SPOT_DRILLS.length);
  };

  const quizScore = CH01_QUIZ.reduce((sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
  const allAnswered = CH01_QUIZ.every((q) => answers[q.id] !== undefined);
  const drillPassCount = Object.keys(passedDrills).length;

  const handleSubmitQuiz = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    onFinishQuiz(quizScore, CH01_QUIZ.length, drillPassCount);
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="quiz-stack">
      {/* Interactive Click-on-Chart Spot-It Drill */}
      <div className="panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">{drill.title}</div>
            <div className="panel-sub">{drill.prompt}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="pill">
              Drills Passed: <strong className="mono">{drillPassCount}/{SPOT_DRILLS.length}</strong>
            </span>
            <button type="button" className="btn btn-sm" onClick={nextDrill}>
              Next Drill <ArrowRight size={13} />
            </button>
          </div>
        </div>

        <div style={{ padding: '12px 16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block', maxHeight: 240 }}
            role="group"
            aria-label={drill.prompt}
          >
            {drill.candles.map((c, idx) => {
              const cx = 30 + STEP_X * (idx + 0.5);
              const bull = c.close >= c.open;
              const col = bull ? 'var(--bull)' : 'var(--bear)';
              const top = y(Math.max(c.open, c.close));
              const bot = y(Math.min(c.open, c.close));
              const isPicked = drillChoice === idx;
              const isCorrect = idx === drill.correctIndex;
              const showOk = drillChoice !== null && isCorrect;
              const showErr = isPicked && !isCorrect;

              return (
                <g
                  key={c.time}
                  onClick={() => handlePickCandle(idx)}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Candle ${idx + 1}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handlePickCandle(idx);
                  }}
                >
                  <rect
                    x={cx - STEP_X * 0.44}
                    y={10}
                    width={STEP_X * 0.88}
                    height={H - 22}
                    rx={6}
                    fill={
                      showOk
                        ? 'var(--bull-soft)'
                        : showErr
                        ? 'var(--bear-soft)'
                        : 'transparent'
                    }
                    stroke={showOk ? 'var(--bull)' : showErr ? 'var(--bear)' : 'transparent'}
                    strokeWidth={1.5}
                  />
                  <line x1={cx} y1={y(c.high)} x2={cx} y2={y(c.low)} stroke={col} strokeWidth={2.2} strokeLinecap="round" />
                  <rect
                    x={cx - STEP_X * 0.25}
                    y={top}
                    width={STEP_X * 0.5}
                    height={Math.max(3, bot - top)}
                    fill={col}
                    rx={2.5}
                  />
                  <text
                    x={cx}
                    y={H - 14}
                    textAnchor="middle"
                    fill={showOk ? 'var(--bull)' : showErr ? 'var(--bear)' : 'var(--text-muted)'}
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    #{idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ padding: '12px 18px', borderTop: '1px solid var(--border)' }}>
          {drillChoice === null ? (
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              Tap directly on any candle above to test your eye.
            </p>
          ) : drillChoice === drill.correctIndex ? (
            <div className="feedback-line ok" style={{ marginTop: 0, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <CheckCircle2 size={16} style={{ color: 'var(--bull)', flexShrink: 0, marginTop: 1 }} />
              <span><strong>Spot on!</strong> {drill.explanation}</span>
            </div>
          ) : (
            <div className="feedback-line err" style={{ marginTop: 0, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <XCircle size={16} style={{ color: 'var(--bear)', flexShrink: 0, marginTop: 1 }} />
              <span><strong>Not quite (#{drillChoice + 1}).</strong> Look at Candle #{drill.correctIndex + 1} highlighted in green: {drill.explanation}</span>
            </div>
          )}
        </div>
      </div>

      {/* Checkpoint Quiz */}
      <div className="panel panel-pad">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <div>
            <h3 className="panel-title">Chapter 1 Checkpoint Quiz</h3>
            <p className="panel-sub">Answer all 5 questions · Score <strong>4/5 (80%)</strong> to mark complete locally</p>
          </div>
          {completed && bestQuizScore !== null ? (
            <span className="pill pill-live">
              <CheckCircle2 size={13} />
              Passed · Best {bestQuizScore}/{CH01_QUIZ.length}
            </span>
          ) : bestQuizScore !== null ? (
            <span className="pill pill-warn mono">
              Best so far: {bestQuizScore}/{CH01_QUIZ.length}
            </span>
          ) : null}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {CH01_QUIZ.map((q, qIndex) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div key={q.id} style={{ paddingBottom: 18, borderBottom: qIndex < CH01_QUIZ.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>
                  <span className="mono" style={{ color: 'var(--accent)', marginRight: 8 }}>Q{qIndex + 1}.</span>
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

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 18 }}>
          {!submitted ? (
            <button
              id="submit-ch01-quiz"
              type="button"
              className="btn btn-primary"
              disabled={!allAnswered}
              onClick={handleSubmitQuiz}
            >
              Submit &amp; Grade (4/5 to Pass)
            </button>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              <span className={`pill ${quizScore >= 4 ? 'pill-live' : 'pill-bear'}`}>
                Score: <strong className="mono">{quizScore}/{CH01_QUIZ.length}</strong> · {quizScore >= 4 ? 'Passed!' : 'Need 4/5'}
              </span>
              <button type="button" className="btn" onClick={handleRetake}>
                Retake Quiz
              </button>
              {quizScore >= 4 && (
                <button type="button" className="btn btn-primary" onClick={onOpenSandbox}>
                  Practice on Real Chart <ArrowRight size={14} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
