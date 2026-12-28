import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, Shield, XCircle } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH08_GUIDE } from './guide';

type Tab = 'guide' | 'drill' | 'quiz';

const SW_DRILLS = [
  {
    id: 'sw1',
    title: 'Scenario 1 of 3 — Bullish Higher Low',
    targetLabel: 'Marked Level: HL @ 104',
    question: 'Price bounced from 104 and smashed cleanly ABOVE the old High (112) to achieve a Bullish BOS. Is HL @ 104 STRONG or WEAK?',
    answer: 'strong' as const,
    explanation: 'Because buyers at 104 achieved a genuine BOS above 112, 104 is a STRONG (protected) low.',
    pts: '30,175 110,85 180,145 290,45 360,92',
    mark: { x: 180, y: 145, lineY: 85, lineLabel: 'BOS ↑' },
  },
  {
    id: 'sw2',
    title: 'Scenario 2 of 3 — Uptrend High After Pullback',
    targetLabel: 'Marked Level: High @ 120',
    question: 'In a bullish trend, price printed 120 and dipped modestly toward the Strong Low (104) — failing to break below 104. Is High @ 120 STRONG or WEAK?',
    answer: 'weak' as const,
    explanation: 'High @ 120 failed to break the opposing Strong Low — so it is a WEAK (targeted) high likely to get run once buyers step back in.',
    pts: '30,185 140,120 200,152 300,50 385,108',
    mark: { x: 300, y: 50, lineY: 152, lineLabel: 'Strong Low (Intact)' },
  },
  {
    id: 'sw3',
    title: 'Scenario 3 of 3 — Bearish Lower High',
    targetLabel: 'Marked Level: LH @ 98',
    question: 'Price rejected from 98 and dropped hard BELOW the previous Low (90) causing a Bearish BOS. Is LH @ 98 STRONG or WEAK?',
    answer: 'strong' as const,
    explanation: 'Sellers defending 98 succeeded in breaking structure downward (BOS) — making 98 a STRONG (protected) Lower High.',
    pts: '30,52 130,136 215,78 335,184 395,142',
    mark: { x: 215, y: 78, lineY: 136, lineLabel: 'BOS ↓' },
  },
];

const CH08_QUIZ: QuizQuestion[] = [
  {
    id: 'c8q1',
    prompt: 'What actually earns a swing low the label "STRONG (Protected)" inside an uptrend?',
    options: [
      'Touching the exact same price level twice (double bottom)',
      'Launching a rally strong enough to achieve a valid BOS above the prior high',
      'Printing a single long green candle without breaking prior highs',
    ],
    correctIndex: 1,
    explanation: 'Protection is earned by proving buyers had enough volume to defeat the opposing swing high (BOS).',
  },
  {
    id: 'c8q2',
    prompt: 'Why is a WEAK High in an uptrend usually treated as a Take-Profit target rather than a short entry?',
    options: [
      'It failed to break the Strong Low, leaving buyers in control and stops stacked right above it',
      'Highs can never reverse price after a pullback',
      'Take-profit targets must always sit at round numbers only',
    ],
    correctIndex: 0,
    explanation: 'Weak opposing highs act like magnets because trend continuation expects them to break.',
  },
  {
    id: 'c8q3',
    prompt: 'In a downtrend, price prints a Strong High (110) breaking down to 92, then bounces to 101 and stalls. Until 110 breaks, what is 92?',
    options: ['Strong Protected Low', 'Weak (Targeted) Low', 'Confirmed Bullish CHoCH'],
    correctIndex: 1,
    explanation: 'Until a low produces enough buying power to defeat the opposing Strong High (110), it remains vulnerable to running lower.',
  },
  {
    id: 'c8q4',
    prompt: 'Price slices decisively through a Strong Low with a full bearish body close. What does that tell you?',
    options: [
      'It is simply another discount pullback — immediately buy aggressively',
      'The buyers defending the last major breakout just lost control (high-weight CHoCH)',
      'Market structure no longer applies to this symbol',
    ],
    correctIndex: 1,
    explanation: 'Losing a Strong Low invalidates your prior bullish range and signals real structural weakness.',
  },
  {
    id: 'c8q5',
    prompt: 'Which pair defines an active healthy bullish Trading Range?',
    options: [
      'Weak Low below to Strong High above',
      'Equal Highs above to Equal Lows below',
      'Strong (Protected) Low below to Weak (Targeted) High above',
    ],
    correctIndex: 2,
    explanation: 'Strong Low defends the floor while the Weak High sits above as the natural draw.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onOpenSandbox: () => void;
}

export function Chapter08Page({ progress, onSaveProgress, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<'strong' | 'weak' | null>(null);
  const [passed, setPassed] = useState<Record<string, boolean>>({});

  const d = SW_DRILLS[idx];
  const passCount = Object.keys(passed).length;

  const choose = (ans: 'strong' | 'weak') => {
    setPicked(ans);
    if (ans === d.answer) setPassed((prev) => ({ ...prev, [d.id]: true }));
  };

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part II · Chapter 08
          </div>
          <h1>Strong vs. Weak Highs & Lows</h1>
          <p className="chapter-lead">
            Learn who is truly protected vs. who is just a liquidity target — and tie all of Part II (Market Structure) together.
          </p>
        </div>
        {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'drill'} className={`tab-btn ${tab === 'drill' ? 'active' : ''}`} onClick={() => setTab('drill')}>
          <Shield size={15} /> 1. Strong vs. Weak Drill
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH08_GUIDE} nextLabel="Open 1. Strong vs. Weak Drill" onStartLab={() => setTab('drill')} />}

      {tab === 'drill' && (
        <>
          <TryThisCard
            steps={[
              'Ask ONE question every time: "Did this marked swing actually break the opposing structure (BOS)?"',
              'YES = Strong (Protected). NO = Weak (Targeted magnet).',
              'Complete all 3 scenarios below before taking the final Part II quiz.',
            ]}
          />
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">{d.title}</div>
                <div className="panel-sub">{d.targetLabel}</div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="pill mono">Passed {passCount}/{SW_DRILLS.length}</span>
                <button type="button" className="btn btn-sm" onClick={() => { setPicked(null); setIdx((i) => (i + 1) % SW_DRILLS.length); }}>
                  Next <ArrowRight size={13} />
                </button>
              </div>
            </div>

            <div style={{ padding: '14px 16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
              <svg viewBox="0 0 460 210" style={{ width: '100%', minWidth: 360, height: 'auto', display: 'block', maxHeight: 230 }}>
                <line x1={24} y1={d.mark.lineY} x2={430} y2={d.mark.lineY} stroke="var(--accent)" strokeWidth={1.5} strokeDasharray="4 4" />
                <text x={426} y={d.mark.lineY - 6} textAnchor="end" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">
                  {d.mark.lineLabel}
                </text>
                <polyline points={d.pts} fill="none" stroke="var(--text)" strokeWidth={2.6} strokeLinejoin="round" />
                <circle cx={d.mark.x} cy={d.mark.y} r={8} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={2.2} />
                <text x={d.mark.x} y={d.mark.y > 100 ? d.mark.y + 22 : d.mark.y - 14} textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">
                  ?
                </text>
              </svg>
            </div>

            <div className="panel-pad">
              <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 14 }}>{d.question}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  className={`btn ${picked === 'strong' ? (d.answer === 'strong' ? 'btn-primary' : '') : ''}`}
                  style={picked === 'strong' && d.answer === 'strong' ? { background: 'var(--bull)', borderColor: 'var(--bull)', color: '#fff' } : undefined}
                  onClick={() => choose('strong')}
                >
                  STRONG (Protected)
                </button>
                <button
                  type="button"
                  className="btn"
                  style={picked === 'weak' && d.answer === 'weak' ? { background: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--accent-ink)' } : undefined}
                  onClick={() => choose('weak')}
                >
                  WEAK (Targeted)
                </button>
              </div>

              {picked && (
                <div className={`feedback-line ${picked === d.answer ? 'ok' : 'err'}`} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  {picked === d.answer ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--bull)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={16} style={{ color: 'var(--bear)', flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>
                    <strong>{picked === d.answer ? 'Correct! ' : `Actually ${d.answer.toUpperCase()}: `}</strong>
                    {d.explanation}
                  </span>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 8 Checkpoint Quiz"
          subtitle="Complete all of Part II — Market Structure!"
          questions={CH08_QUIZ}
          progress={progress}
          drillsPassed={passCount}
          nextLabel="Test BOS + CHoCH in Sandbox"
          onFinish={onSaveProgress}
          onNext={onOpenSandbox}
        />
      )}
    </div>
  );
}
