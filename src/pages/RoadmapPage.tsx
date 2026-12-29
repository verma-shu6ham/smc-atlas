import { useState } from 'react';
import { ArrowRight, Bookmark, CheckCircle2, Clock, Trash2, TrendingUp } from 'lucide-react';
import { APPENDICES, CHAPTERS, PARTS } from '../chapters/registry';
import { formatPrice } from '../lib/candleMath';
import { SYMBOLS } from '../lib/marketApi';
import type { AppState } from '../types/curriculum';

function formatTradePrice(symbol: string, price: number): string {
  const decimals = SYMBOLS.find((s) => s.id === symbol)?.decimals ?? 2;
  return formatPrice(price, decimals);
}

interface Props {
  state: AppState;
  onOpenChapter: (id: string) => void;
  onDeleteBookmark: (id: string) => void;
  onDeleteTrade: (id: string) => void;
  onOpenBackup: () => void;
}

export function RoadmapPage({ state, onOpenChapter, onDeleteBookmark, onDeleteTrade, onOpenBackup }: Props) {
  const [tab, setTab] = useState<'chapters' | 'trades' | 'bookmarks'>('chapters');

  const trades = state.trades ?? [];
  const executed = trades.filter((t) => t.outcome === 'win' || t.outcome === 'loss' || t.outcome === 'breakeven');
  const wins = executed.filter((t) => t.outcome === 'win').length;
  const passes = trades.filter((t) => t.outcome === 'pass').length;
  const totalR = executed.reduce((s, t) => s + t.rMultiple, 0);
  const avgR = executed.length > 0 ? totalR / executed.length : 0;
  const winRate = executed.length > 0 ? Math.round((wins / executed.length) * 100) : 0;

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Master Syllabus, Replay Journal & Tracker
          </div>
          <h1>26-Chapter Roadmap & Journal</h1>
          <p className="chapter-lead">
            Chapters mark complete only after scoring ≥80% on their realistic checkpoint quizzes. All replay trades & notes stay saved offline.
          </p>
        </div>
        <button type="button" className="btn btn-sm" onClick={onOpenBackup}>
          Backup / Restore Progress
        </button>
      </header>

      <nav className="tab-strip">
        <button type="button" className={`tab-btn ${tab === 'chapters' ? 'active' : ''}`} onClick={() => setTab('chapters')}>
          Chapters (26)
        </button>
        <button type="button" className={`tab-btn ${tab === 'trades' ? 'active' : ''}`} onClick={() => setTab('trades')}>
          <TrendingUp size={14} />
          Replay Trades ({trades.length})
        </button>
        <button type="button" className={`tab-btn ${tab === 'bookmarks' ? 'active' : ''}`} onClick={() => setTab('bookmarks')}>
          <Bookmark size={14} />
          Observations ({state.bookmarks.length})
        </button>
      </nav>

      {tab === 'chapters' && (
        <div>
          {PARTS.map((part) => {
            const list = CHAPTERS.filter((c) => c.part === part.number);
            const completed = list.filter((c) => state.progress[c.id]?.completed).length;

            return (
              <section key={part.number} className="part-block">
                <div className="section-head" style={{ marginBottom: 10 }}>
                  <div>
                    <span className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', marginRight: 8 }}>
                      PART {part.roman}
                    </span>
                    <h2 style={{ display: 'inline', fontSize: 16.5 }}>{part.title}</h2>
                  </div>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {completed} / {list.length} completed
                  </span>
                </div>

                <div className="panel">
                  {list.map((ch) => {
                    const prog = state.progress[ch.id];
                    const isDone = Boolean(prog?.completed);
                    const isActive = ch.status === 'active';

                    return (
                      <div
                        key={ch.id}
                        className={`chapter-row ${isActive ? 'clickable' : ''}`}
                        onClick={() => isActive && onOpenChapter(ch.id)}
                        role={isActive ? 'button' : undefined}
                        tabIndex={isActive ? 0 : undefined}
                        onKeyDown={(e) => {
                          if (isActive && (e.key === 'Enter' || e.key === ' ')) onOpenChapter(ch.id);
                        }}
                      >
                        <div className={`chapter-num ${isDone ? 'done' : isActive ? 'active' : ''}`}>
                          {isDone ? <CheckCircle2 size={15} /> : String(ch.number).padStart(2, '0')}
                        </div>
                        <div className="chapter-info">
                          <h3>{ch.title}</h3>
                          <p>{ch.subtitle}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                          {isDone ? (
                            <span className="pill pill-live">Done</span>
                          ) : prog?.bestQuizScore !== null && prog?.bestQuizScore !== undefined ? (
                            <span className="pill pill-warn mono">Best {prog.bestQuizScore}/{prog.quizTotal}</span>
                          ) : isActive ? (
                            <span className="pill pill-warn">Open Lab <ArrowRight size={11} /></span>
                          ) : (
                            <span className="pill"><Clock size={11} /> Planned</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}

          <section className="part-block">
            <div className="section-head" style={{ marginBottom: 10 }}>
              <h2 style={{ fontSize: 16.5 }}>Appendices (Built As We Finish)</h2>
            </div>
            <div className="panel">
              {APPENDICES.map((app) => (
                <div key={app.id} className="chapter-row">
                  <div className="chapter-num" style={{ width: 52, fontSize: 11 }}>{app.code}</div>
                  <div className="chapter-info">
                    <h3>{app.title}</h3>
                    <p>{app.desc}</p>
                  </div>
                  <span className="pill">Planned</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'trades' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="metrics-strip" style={{ marginBottom: 0 }}>
            <div className="metric-cell">
              <div className="metric-label">Executed Trades</div>
              <div className="metric-value mono">{executed.length}</div>
              <div className="metric-note">{passes} disciplined Pass decision(s)</div>
            </div>
            <div className="metric-cell">
              <div className="metric-label">Win Rate (excl. Pass)</div>
              <div className="metric-value mono">{executed.length > 0 ? `${winRate}%` : '—'}</div>
              <div className="metric-note">{executed.length < 30 ? 'Need 30–50 trades for real signal' : 'Meaningful sample reached'}</div>
            </div>
            <div className="metric-cell">
              <div className="metric-label">Net Result (after fees)</div>
              <div className="metric-value mono" style={{ color: totalR > 0 ? 'var(--bull)' : totalR < 0 ? 'var(--bear)' : 'var(--text)' }}>
                {executed.length > 0 ? `${totalR >= 0 ? '+' : ''}${totalR.toFixed(2)}R` : '—'}
              </div>
              <div className="metric-note">Avg: {avgR >= 0 ? '+' : ''}{avgR.toFixed(2)}R / trade</div>
            </div>
          </div>

          <div className="panel">
            {trades.length === 0 ? (
              <div className="empty-state">
                No replay trades logged yet. Open <strong>Chart Sandbox → Blind Replay Mode</strong> and take your first Long, Short, or Pass decision.
              </div>
            ) : (
              trades.map((tr) => (
                <div key={tr.id} className="bookmark-item">
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginBottom: 4 }}>
                      <span
                        className={`pill mono ${
                          tr.outcome === 'win'
                            ? 'pill-live'
                            : tr.outcome === 'loss'
                            ? 'pill-bear'
                            : 'pill-warn'
                        }`}
                      >
                        {tr.outcome === 'pass'
                          ? 'PASS'
                          : `${tr.direction.toUpperCase()} · ${tr.outcome.toUpperCase()} ${tr.rMultiple >= 0 ? '+' : ''}${tr.rMultiple.toFixed(2)}R`}
                      </span>
                      <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                        {tr.symbol} ({tr.timeframe.toUpperCase()}) · {tr.setupTag}
                      </span>
                      {tr.regime && (
                        <span className="pill" style={{ fontSize: 10.5, padding: '1px 7px' }}>{tr.regime}</span>
                      )}
                      {tr.session && (
                        <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{tr.session}</span>
                      )}
                      {tr.feeBps > 0 && (
                        <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                          {tr.feeBps} bps fees
                        </span>
                      )}
                    </div>
                    {tr.note && <p style={{ fontSize: 13, color: 'var(--text)' }}>{tr.note}</p>}
                    <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
                      Entry {formatTradePrice(tr.symbol, tr.entryPrice)}
                      {tr.exitPrice !== undefined ? ` → Exit ${formatTradePrice(tr.symbol, tr.exitPrice)}` : ''} · {new Date(tr.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => onDeleteTrade(tr.id)} aria-label="Delete trade log">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'bookmarks' && (
        <div className="panel">
          {state.bookmarks.length === 0 ? (
            <div className="empty-state">
              No saved chart observations yet. Open the <strong>Chart Sandbox</strong>, inspect any symbol, and save a note to build your study journal.
            </div>
          ) : (
            state.bookmarks.map((bm) => (
              <div key={bm.id} className="bookmark-item">
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginBottom: 4 }}>
                    <span className="pill pill-warn mono">{bm.symbol} · {bm.timeframe.toUpperCase()}</span>
                    <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {bm.chapterRef} · {new Date(bm.createdAt).toLocaleDateString()}
                    </span>
                    {bm.priceHint && (
                      <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>@ {bm.priceHint}</span>
                    )}
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--text)' }}>{bm.note}</p>
                </div>
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => onDeleteBookmark(bm.id)} aria-label="Delete observation" title="Delete observation">
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
