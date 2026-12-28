import { useState } from 'react';
import { ArrowRight, Bookmark, CheckCircle2, Clock, Trash2 } from 'lucide-react';
import { APPENDICES, CHAPTERS, PARTS } from '../chapters/registry';
import type { AppState } from '../types/curriculum';

interface Props {
  state: AppState;
  onOpenChapter: (id: string) => void;
  onDeleteBookmark: (id: string) => void;
  onOpenBackup: () => void;
}

export function RoadmapPage({ state, onOpenChapter, onDeleteBookmark, onOpenBackup }: Props) {
  const [tab, setTab] = useState<'chapters' | 'bookmarks'>('chapters');

  return (
    <div>
      <header className="chapter-header">
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Master Syllabus & Tracker
          </div>
          <h1>26-Chapter SMC Roadmap</h1>
          <p className="chapter-lead">
            Slow, progressive growth — one new interactive chapter and chart detector added at a time. Progress stays saved offline on this device.
          </p>
        </div>
        <button type="button" className="btn btn-sm" onClick={onOpenBackup}>
          Backup / Restore Progress
        </button>
      </header>

      <nav className="tab-strip">
        <button
          type="button"
          className={`tab-btn ${tab === 'chapters' ? 'active' : ''}`}
          onClick={() => setTab('chapters')}
        >
          Chapters (26)
        </button>
        <button
          type="button"
          className={`tab-btn ${tab === 'bookmarks' ? 'active' : ''}`}
          onClick={() => setTab('bookmarks')}
        >
          <Bookmark size={14} />
          Saved Observations ({state.bookmarks.length})
        </button>
      </nav>

      {tab === 'chapters' ? (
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
                          ) : isActive ? (
                            <span className="pill pill-warn">
                              Open Lab <ArrowRight size={11} />
                            </span>
                          ) : (
                            <span className="pill">
                              <Clock size={11} /> Planned
                            </span>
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
      ) : (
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
                      <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                        @ {bm.priceHint}
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--text)' }}>{bm.note}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => onDeleteBookmark(bm.id)}
                  aria-label="Delete observation"
                  title="Delete observation"
                >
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
