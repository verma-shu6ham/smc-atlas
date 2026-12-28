import { useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  CandlestickChart,
  Compass,
  Download,
  Home,
  Layers,
  Map,
  Moon,
  Sun,
  HardDriveDownload,
} from 'lucide-react';
import { CHAPTERS } from './chapters/registry';
import { Chapter01Page } from './chapters/ch01-candlesticks/Chapter01Page';
import { Chapter02Page } from './chapters/ch02-orders/Chapter02Page';
import { Chapter03Page } from './chapters/ch03-swings/Chapter03Page';
import { BackupModal } from './components/BackupModal';
import { loadAppState, saveAppState } from './lib/storage';
import { HomePage } from './pages/HomePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { SandboxPage } from './pages/SandboxPage';
import type { AppState, ChartBookmark } from './types/curriculum';
import type { Timeframe } from './types/market';

type View = 'home' | 'chapter' | 'sandbox' | 'roadmap';
type ChapterId = 'ch01' | 'ch02' | 'ch03';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

function BrandIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <line x1="3" y1="6.5" x2="21" y2="6.5" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="2.5 2" />
      <line x1="8" y1="9" x2="8" y2="19" stroke="var(--bear)" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="6" y="11" width="4" height="5.5" fill="var(--bear)" rx="0.8" />
      <line x1="16" y1="4" x2="16" y2="17" stroke="var(--bull)" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="14" y="8" width="4" height="6.5" fill="var(--bull)" rx="0.8" />
    </svg>
  );
}

const ACTIVE_NAV_CHAPTERS: { id: ChapterId; label: string; icon: typeof BookOpen }[] = [
  { id: 'ch01', label: 'Ch. 01 · Candles', icon: BookOpen },
  { id: 'ch02', label: 'Ch. 02 · Orders', icon: Layers },
  { id: 'ch03', label: 'Ch. 03 · Swings', icon: Activity },
];

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [view, setView] = useState<View>('home');
  const [activeChapter, setActiveChapter] = useState<ChapterId>('ch01');
  const [backupOpen, setBackupOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', state.theme === 'dark' ? '#0E1116' : '#F6F4EF');
    }
    saveAppState(state);
  }, [state]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const openChapter = (id: string) => {
    if (id === 'ch01' || id === 'ch02' || id === 'ch03') {
      setActiveChapter(id);
      setView('chapter');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const saveChapterProgress = (chapterId: ChapterId) => (score: number, total: number, drillsPassed: number) => {
    setState((prev) => {
      const existing = prev.progress[chapterId];
      const best =
        existing?.bestQuizScore !== null && existing?.bestQuizScore !== undefined
          ? Math.max(existing.bestQuizScore, score)
          : score;
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [chapterId]: {
            completed: true,
            bestQuizScore: best,
            quizTotal: total,
            drillsPassed: Math.max(existing?.drillsPassed ?? 0, drillsPassed),
            completedAt: existing?.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleAddBookmark = (bm: ChartBookmark) => {
    setState((prev) => ({ ...prev, bookmarks: [bm, ...prev.bookmarks] }));
  };

  const handleDeleteBookmark = (id: string) => {
    setState((prev) => ({ ...prev, bookmarks: prev.bookmarks.filter((b) => b.id !== id) }));
  };

  const handleChangeDefaults = (symbol: string, tf: Timeframe) => {
    setState((prev) =>
      prev.defaultSymbol === symbol && prev.defaultTimeframe === tf
        ? prev
        : { ...prev, defaultSymbol: symbol, defaultTimeframe: tf }
    );
  };

  const completedCount = Object.values(state.progress).filter((p) => p.completed).length;
  const pct = Math.round((completedCount / CHAPTERS.length) * 100);

  const crumbLabel =
    view === 'home'
      ? 'Overview'
      : view === 'sandbox'
      ? 'Chart Sandbox'
      : view === 'roadmap'
      ? '26-Chapter Roadmap'
      : `Part I · Chapter ${activeChapter.slice(2)}`;

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <div className="brand">
          <div className="brand-mark">
            <BrandIcon />
          </div>
          <div>
            <div className="brand-title">SMC Atlas</div>
            <div className="brand-sub">Visual Price Action Book</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Workspace</div>
          <button
            type="button"
            className={`nav-item ${view === 'home' ? 'active' : ''}`}
            onClick={() => setView('home')}
          >
            <span className="nav-item-left">
              <Home size={16} />
              <span>Overview</span>
            </span>
          </button>

          <button
            type="button"
            className={`nav-item ${view === 'sandbox' ? 'active' : ''}`}
            onClick={() => setView('sandbox')}
          >
            <span className="nav-item-left">
              <CandlestickChart size={16} />
              <span>Chart Sandbox</span>
            </span>
            <span className="nav-badge">Live</span>
          </button>

          <button
            type="button"
            className={`nav-item ${view === 'roadmap' ? 'active' : ''}`}
            onClick={() => setView('roadmap')}
          >
            <span className="nav-item-left">
              <Map size={16} />
              <span>Roadmap & Notes</span>
            </span>
            <span className="nav-badge">{state.bookmarks.length}</span>
          </button>

          <div className="nav-section-label" style={{ marginTop: 10 }}>Part I · Foundations</div>
          {ACTIVE_NAV_CHAPTERS.map((ch) => {
            const Icon = ch.icon;
            const isActive = view === 'chapter' && activeChapter === ch.id;
            const isDone = Boolean(state.progress[ch.id]?.completed);
            return (
              <button
                key={ch.id}
                type="button"
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => openChapter(ch.id)}
              >
                <span className="nav-item-left">
                  <Icon size={16} />
                  <span>{ch.label}</span>
                </span>
                <span className={`nav-badge ${isDone ? 'done' : ''}`}>
                  {isDone ? 'Done' : ch.id === 'ch03' ? 'New' : 'Open'}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="mini-progress-wrap">
            <div className="mini-progress-row">
              <span>Book Progress</span>
              <span className="mono">{completedCount}/{CHAPTERS.length}</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${Math.max(pct, completedCount > 0 ? 4 : 0)}%` }} />
            </div>
          </div>

          <button type="button" className="btn btn-sm" style={{ width: '100%' }} onClick={() => setBackupOpen(true)}>
            <HardDriveDownload size={14} />
            Backup / Restore
          </button>
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <div className="topbar-left">
            <div className="mobile-brand">
              <BrandIcon />
              <span>SMC Atlas</span>
            </div>
            <div className="topbar-crumb">
              SMC Atlas / <strong>{crumbLabel}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            {installPrompt && (
              <button type="button" className="btn btn-sm btn-primary" onClick={() => void handleInstall()}>
                <Download size={14} />
                Install App
              </button>
            )}
            <button
              type="button"
              className="btn btn-icon btn-ghost"
              onClick={() => setBackupOpen(true)}
              title="Backup or restore progress"
              aria-label="Backup or restore progress"
            >
              <HardDriveDownload size={16} />
            </button>
            <button
              id="theme-toggle-btn"
              type="button"
              className="btn btn-icon"
              onClick={toggleTheme}
              title={state.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-label="Toggle color theme"
            >
              {state.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        <main className="page-container">
          {view === 'home' && (
            <HomePage
              state={state}
              onNavigate={(v) => {
                if (v === 'ch01' || v === 'ch02' || v === 'ch03') openChapter(v);
                else setView(v);
              }}
            />
          )}
          {view === 'chapter' && activeChapter === 'ch01' && (
            <Chapter01Page
              progress={state.progress['ch01']}
              onSaveProgress={saveChapterProgress('ch01')}
              onOpenSandbox={() => setView('sandbox')}
            />
          )}
          {view === 'chapter' && activeChapter === 'ch02' && (
            <Chapter02Page
              progress={state.progress['ch02']}
              onSaveProgress={saveChapterProgress('ch02')}
              onNextChapter={() => openChapter('ch03')}
            />
          )}
          {view === 'chapter' && activeChapter === 'ch03' && (
            <Chapter03Page
              progress={state.progress['ch03']}
              onSaveProgress={saveChapterProgress('ch03')}
              onOpenSandbox={() => setView('sandbox')}
            />
          )}
          {view === 'sandbox' && (
            <SandboxPage
              theme={state.theme}
              defaultSymbol={state.defaultSymbol}
              defaultTimeframe={state.defaultTimeframe}
              onChangeDefaults={handleChangeDefaults}
              onAddBookmark={handleAddBookmark}
            />
          )}
          {view === 'roadmap' && (
            <RoadmapPage
              state={state}
              onOpenChapter={openChapter}
              onDeleteBookmark={handleDeleteBookmark}
              onOpenBackup={() => setBackupOpen(true)}
            />
          )}
        </main>
      </div>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        <div className="bottom-nav-inner">
          <button
            type="button"
            className={`bottom-tab ${view === 'home' ? 'active' : ''}`}
            onClick={() => setView('home')}
          >
            <Home size={18} />
            <span>Home</span>
          </button>
          <button
            type="button"
            className={`bottom-tab ${view === 'chapter' ? 'active' : ''}`}
            onClick={() => setView('chapter')}
          >
            <BookOpen size={18} />
            <span>Ch. {Number(activeChapter.slice(2))}</span>
          </button>
          <button
            type="button"
            className={`bottom-tab ${view === 'sandbox' ? 'active' : ''}`}
            onClick={() => setView('sandbox')}
          >
            <CandlestickChart size={18} />
            <span>Chart</span>
          </button>
          <button
            type="button"
            className={`bottom-tab ${view === 'roadmap' ? 'active' : ''}`}
            onClick={() => setView('roadmap')}
          >
            <Compass size={18} />
            <span>Book</span>
          </button>
        </div>
      </nav>

      {backupOpen && (
        <BackupModal
          state={state}
          onImport={(next) => setState(next)}
          onClose={() => setBackupOpen(false)}
        />
      )}
    </div>
  );
}
