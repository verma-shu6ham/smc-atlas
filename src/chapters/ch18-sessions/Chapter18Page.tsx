import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CheckSquare, Clock } from 'lucide-react';
import { ChapterGuide } from '../../components/lesson/ChapterGuide';
import { ChapterQuiz } from '../../components/lesson/ChapterQuiz';
import { TryThisCard } from '../../components/lesson/TryThisCard';
import type { ChapterProgress, QuizQuestion } from '../../types/curriculum';
import { CH18_GUIDE } from './guide';

type Tab = 'guide' | 'lab' | 'quiz';

const SESSIONS = [
  { id: 'asia', name: 'Asia Session', ist: '05:30 – 12:30 IST', utc: '00:00 – 07:00 UTC', start: 0, width: 29.2, color: '#4B91D6', note: 'Often builds a relatively tight box; mark Asia High & Low as clean overnight liquidity pools.' },
  { id: 'nse', name: 'NSE Cash + F&O (Mon–Fri)', ist: '09:15 – 15:30 IST', utc: '03:45 – 10:00 UTC', start: 15.6, width: 26.0, color: 'var(--accent)', note: 'Pre-open 09:00–09:15 · Equity cash 09:15–15:30 · CAS 2.0 auction 15:30–15:40 · F&O to 15:45 IST (expiring index stops at 15:30, settled on 15:00–15:30 VWAP; eff. Dec 7, 2026).' },
  { id: 'ldn', name: 'London Killzone (winter)', ist: '12:30 – 15:30 IST', utc: '07:00 – 10:00 UTC', start: 29.2, width: 12.5, color: 'var(--bull)', note: 'European bank open — shifts ~1 hr earlier in IST during UK BST summer. Frequently sweeps Asia’s range before expanding.' },
  { id: 'ny', name: 'New York Killzone (winter)', ist: '17:30 – 21:30 IST', utc: '12:00 – 16:00 UTC', start: 50.0, width: 16.7, color: 'var(--bear)', note: 'Peak overlap — shifts ~1 hr earlier in IST during US EDT summer. 08:30 ET news (CPI/NFP) lands at 18:00 IST (EDT) / 19:00 IST (EST).' },
];

const CH18_QUIZ: QuizQuestion[] = [
  {
    id: 'c18q1',
    prompt: 'Why do SMC traders mark the Asian Range High and Low before London opens?',
    options: [
      'Because quieter overnight consolidation frequently accumulates clean BSL/SSL orders that London sweeps first',
      'Because the Asian range typically acts as the final high and low for the entire trading day',
      'Because exchanges halt trading during London Killzone',
    ],
    correctIndex: 0,
    explanation: 'Overnight boxes build clean resting stops along both horizontal edges.',
  },
  {
    id: 'c18q2',
    prompt: 'What window is the standard NSE Cash Market session in Indian Standard Time (IST)?',
    options: ['08:00 – 14:00 IST', '09:15 – 15:30 IST (Mon–Fri)', '12:30 – 18:30 IST'],
    correctIndex: 1,
    explanation: 'NSE cash runs 09:15–15:30 IST (03:45–10:00 UTC) Monday through Friday.',
  },
  {
    id: 'c18q3',
    prompt: 'Why do identical 15m sweep patterns often chop sideways during dead off-hours compared to London/NY Killzones?',
    options: [
      'Lower institutional participation means thinner order flow, wider spreads, and weaker follow-through',
      'Candlestick math changes outside London hours',
      'Stop-losses do not exist outside Killzones',
    ],
    correctIndex: 0,
    explanation: 'Volume drives displacement and target completion.',
  },
  {
    id: 'c18q4',
    prompt: 'Which window roughly corresponds to the New York Killzone (12:00–16:00 UTC) in IST?',
    options: ['06:30 – 10:30 IST', '17:30 – 21:30 IST', '23:00 – 03:00 IST'],
    correctIndex: 1,
    explanation: 'IST = UTC + 5:30, so 12:00–16:00 UTC equals 17:30–21:30 IST.',
  },
  {
    id: 'c18q5',
    prompt: 'What is the smartest rule for low-energy midday chop (e.g., 12:00–13:30 IST on NSE)?',
    options: [
      'Double position size to compensate for smaller moves',
      'Recognize reduced follow-through and stand aside / trade smaller until volume returns',
      'Switch down to the 1-second chart to force setups',
    ],
    correctIndex: 1,
    explanation: 'Protecting mental capital during slow hours leaves you sharp for real expansion windows.',
  },
];

interface Props {
  progress?: ChapterProgress;
  onSaveProgress: (score: number, total: number, drillsPassed: number) => void;
  onNextChapter: () => void;
  onOpenSandbox: () => void;
}

export function Chapter18Page({ progress, onSaveProgress, onNextChapter, onOpenSandbox }: Props) {
  const [tab, setTab] = useState<Tab>('guide');
  const [tz, setTz] = useState<'IST' | 'UTC'>('IST');
  const [selected, setSelected] = useState(SESSIONS[2].id);

  const cur = SESSIONS.find((s) => s.id === selected) ?? SESSIONS[0];

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Part V · Chapter 18
          </div>
          <h1>Time &amp; Trading Sessions (IST / UTC)</h1>
          <p className="chapter-lead">
            Learn WHEN institutional volume shows up — then toggle <strong>LDN/NY</strong> or <strong>NSE IST</strong> shading live in Chart Sandbox.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {progress?.completed && <span className="pill pill-live"><CheckCircle2 size={13} /> Completed</span>}
          <button type="button" className="btn btn-sm" onClick={onOpenSandbox}>
            Try Sessions Live <ArrowRight size={13} />
          </button>
        </div>
      </header>

      <nav className="tab-strip" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'guide'} className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <BookOpen size={15} /> 0. Read First
        </button>
        <button type="button" role="tab" aria-selected={tab === 'lab'} className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
          <Clock size={15} /> 1. 24-Hour Session Map
        </button>
        <button type="button" role="tab" aria-selected={tab === 'quiz'} className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <CheckSquare size={15} /> 2. Quiz
        </button>
      </nav>

      {tab === 'guide' && <ChapterGuide content={CH18_GUIDE} nextLabel="Open 1. 24-Hour Session Map" onStartLab={() => setTab('lab')} />}

      {tab === 'lab' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TryThisCard
            steps={[
              'Click each session bar (Asia, NSE, London, New York) to inspect its exact IST & UTC hours and typical behavior.',
              'Toggle IST ↔ UTC to build instant mental conversion (+05:30).',
            ]}
          />
          <div className="panel panel-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <div>
                <h3 className="panel-title">Global 24-Hour Timeline (00:00 → 24:00 UTC)</h3>
                <p className="panel-sub">Click any band below to inspect trading context</p>
              </div>
              <div className="segmented">
                <button type="button" className={`seg-btn mono ${tz === 'IST' ? 'active' : ''}`} onClick={() => setTz('IST')}>IST (+5:30)</button>
                <button type="button" className={`seg-btn mono ${tz === 'UTC' ? 'active' : ''}`} onClick={() => setTz('UTC')}>UTC</button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {SESSIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelected(s.id)}
                  style={{
                    textAlign: 'left',
                    background: selected === s.id ? 'var(--surface-hover)' : 'var(--bg-subtle)',
                    border: `1px solid ${selected === s.id ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: 8,
                    padding: '9px 12px',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                    <strong style={{ color: 'var(--text)' }}>{s.name}</strong>
                    <span className="mono" style={{ color: 'var(--text-secondary)' }}>{tz === 'IST' ? s.ist : s.utc}</span>
                  </div>
                  <div style={{ position: 'relative', height: 10, borderRadius: 5, background: 'var(--border)', overflow: 'hidden' }}>
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        left: `${s.start}%`,
                        width: `${s.width}%`,
                        background: s.color,
                        borderRadius: 5,
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>

            <div className="feedback-line" style={{ marginTop: 0 }}>
              <strong>{cur.name} ({tz === 'IST' ? cur.ist : cur.utc}): </strong>
              {cur.note}
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <ChapterQuiz
          title="Chapter 18 Checkpoint Quiz"
          subtitle="Master IST/UTC session timing & Killzone discipline"
          questions={CH18_QUIZ}
          progress={progress}
          nextLabel="Continue to Chapter 19 (News)"
          onFinish={onSaveProgress}
          onNext={onNextChapter}
        />
      )}
    </div>
  );
}
