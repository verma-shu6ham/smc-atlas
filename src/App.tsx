import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  BookOpen,
  Calculator,
  CandlestickChart,
  Clock,
  Compass,
  Crosshair,
  Download,
  Droplets,
  Flame,
  GitBranch,
  Home,
  Layers,
  Map,
  Moon,
  Percent,
  RefreshCw,
  Repeat,
  Scale,
  ScanLine,
  Shield,
  ShieldCheck,
  Sun,
  Target,
  TrendingUp,
  Zap,
  HardDriveDownload,
} from 'lucide-react';
import { CHAPTERS } from './chapters/registry';
import { Chapter01Page } from './chapters/ch01-candlesticks/Chapter01Page';
import { Chapter02Page } from './chapters/ch02-orders/Chapter02Page';
import { Chapter03Page } from './chapters/ch03-swings/Chapter03Page';
import { Chapter04Page } from './chapters/ch04-structure/Chapter04Page';
import { Chapter05Page } from './chapters/ch05-bos/Chapter05Page';
import { Chapter06Page } from './chapters/ch06-choch/Chapter06Page';
import { Chapter07Page } from './chapters/ch07-internal-swing/Chapter07Page';
import { Chapter08Page } from './chapters/ch08-strong-weak/Chapter08Page';
import { Chapter09Page } from './chapters/ch09-liquidity/Chapter09Page';
import { Chapter10Page } from './chapters/ch10-pools/Chapter10Page';
import { Chapter11Page } from './chapters/ch11-inducement/Chapter11Page';
import { Chapter12Page } from './chapters/ch12-sweeps/Chapter12Page';
import { Chapter13Page } from './chapters/ch13-displacement/Chapter13Page';
import { Chapter14Page } from './chapters/ch14-fvg/Chapter14Page';
import { Chapter15Page } from './chapters/ch15-ob/Chapter15Page';
import { Chapter16Page } from './chapters/ch16-breakers/Chapter16Page';
import { Chapter17Page } from './chapters/ch17-pd-zones/Chapter17Page';
import { Chapter18Page } from './chapters/ch18-sessions/Chapter18Page';
import { Chapter19Page } from './chapters/ch19-news/Chapter19Page';
import { Chapter20Page } from './chapters/ch20-mtf/Chapter20Page';
import { Chapter21Page } from './chapters/ch21-amd/Chapter21Page';
import { Chapter22Page } from './chapters/ch22-entry/Chapter22Page';
import { Chapter23Page } from './chapters/ch23-execution/Chapter23Page';
import { Chapter24Page } from './chapters/ch24-risk/Chapter24Page';
import { Chapter25Page } from './chapters/ch25-backtest/Chapter25Page';
import { Chapter26Page } from './chapters/ch26-critique/Chapter26Page';
import { BackupModal } from './components/BackupModal';
import { loadAppState, saveAppState } from './lib/storage';
import { HomePage } from './pages/HomePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { SandboxPage } from './pages/SandboxPage';
import type { AppState, ChartBookmark } from './types/curriculum';
import type { Timeframe } from './types/market';

type View = 'home' | 'chapter' | 'sandbox' | 'roadmap';
export type ActiveChapterId =
  | 'ch01' | 'ch02' | 'ch03'
  | 'ch04' | 'ch05' | 'ch06' | 'ch07' | 'ch08'
  | 'ch09' | 'ch10' | 'ch11' | 'ch12'
  | 'ch13' | 'ch14' | 'ch15' | 'ch16' | 'ch17'
  | 'ch18' | 'ch19' | 'ch20' | 'ch21'
  | 'ch22' | 'ch23' | 'ch24' | 'ch25' | 'ch26';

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

const PART1_NAV: { id: ActiveChapterId; label: string; icon: typeof BookOpen }[] = [
  { id: 'ch01', label: 'Ch. 01 · Candles', icon: BookOpen },
  { id: 'ch02', label: 'Ch. 02 · Orders', icon: Layers },
  { id: 'ch03', label: 'Ch. 03 · Swings', icon: Activity },
];

const PART2_NAV: { id: ActiveChapterId; label: string; icon: typeof BookOpen }[] = [
  { id: 'ch04', label: 'Ch. 04 · Trend', icon: TrendingUp },
  { id: 'ch05', label: 'Ch. 05 · BOS', icon: GitBranch },
  { id: 'ch06', label: 'Ch. 06 · CHoCH', icon: RefreshCw },
  { id: 'ch07', label: 'Ch. 07 · Layers', icon: Layers },
  { id: 'ch08', label: 'Ch. 08 · Levels', icon: Shield },
];

const PART3_NAV: { id: ActiveChapterId; label: string; icon: typeof BookOpen }[] = [
  { id: 'ch09', label: 'Ch. 09 · BSL/SSL', icon: Droplets },
  { id: 'ch10', label: 'Ch. 10 · Pools', icon: Map },
  { id: 'ch11', label: 'Ch. 11 · IDM', icon: Target },
  { id: 'ch12', label: 'Ch. 12 · Sweeps', icon: Flame },
];

const PART4_NAV: { id: ActiveChapterId; label: string; icon: typeof BookOpen }[] = [
  { id: 'ch13', label: 'Ch. 13 · Disp.', icon: Zap },
  { id: 'ch14', label: 'Ch. 14 · FVG', icon: ScanLine },
  { id: 'ch15', label: 'Ch. 15 · OB', icon: Layers },
  { id: 'ch16', label: 'Ch. 16 · Breaker', icon: Repeat },
  { id: 'ch17', label: 'Ch. 17 · PD/OTE', icon: Percent },
];

const PART5_NAV: { id: ActiveChapterId; label: string; icon: typeof BookOpen }[] = [
  { id: 'ch18', label: 'Ch. 18 · Time', icon: Clock },
  { id: 'ch19', label: 'Ch. 19 · News', icon: AlertTriangle },
  { id: 'ch20', label: 'Ch. 20 · MTF', icon: Compass },
  { id: 'ch21', label: 'Ch. 21 · AMD', icon: Layers },
];

const PART6_NAV: { id: ActiveChapterId; label: string; icon: typeof BookOpen }[] = [
  { id: 'ch22', label: 'Ch. 22 · Entry', icon: Crosshair },
  { id: 'ch23', label: 'Ch. 23 · SL/TP', icon: ShieldCheck },
  { id: 'ch24', label: 'Ch. 24 · Risk', icon: Calculator },
  { id: 'ch25', label: 'Ch. 25 · Stats', icon: BarChart3 },
  { id: 'ch26', label: 'Ch. 26 · Audit', icon: Scale },
];

const VALID_IDS = new Set<string>(
  [...PART1_NAV, ...PART2_NAV, ...PART3_NAV, ...PART4_NAV, ...PART5_NAV, ...PART6_NAV].map((c) => c.id)
);

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [view, setView] = useState<View>('home');
  const [activeChapter, setActiveChapter] = useState<ActiveChapterId>('ch01');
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
    if (VALID_IDS.has(id)) {
      setActiveChapter(id as ActiveChapterId);
      setView('chapter');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const saveChapterProgress = (chapterId: ActiveChapterId) => (score: number, total: number, drillsPassed: number) => {
    setState((prev) => {
      const existing = prev.progress[chapterId];
      const passedNow = total > 0 && score / total >= 0.8;
      const best =
        existing?.bestQuizScore !== null && existing?.bestQuizScore !== undefined
          ? Math.max(existing.bestQuizScore, score)
          : score;
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [chapterId]: {
            completed: Boolean(existing?.completed) || passedNow,
            bestQuizScore: best,
            quizTotal: total,
            drillsPassed: Math.max(existing?.drillsPassed ?? 0, drillsPassed),
            completedAt: existing?.completedAt ?? (passedNow ? new Date().toISOString() : undefined),
          },
        },
      };
    });
  };

  const handleLogTrade = (trade: import('./types/curriculum').PaperTrade) => {
    setState((prev) => ({ ...prev, trades: [trade, ...(prev.trades ?? [])] }));
  };

  const handleDeleteTrade = (id: string) => {
    setState((prev) => ({ ...prev, trades: (prev.trades ?? []).filter((t) => t.id !== id) }));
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
  const chNum = Number(activeChapter.slice(2));
  const partLabel =
    chNum <= 3
      ? 'Part I'
      : chNum <= 8
      ? 'Part II'
      : chNum <= 12
      ? 'Part III'
      : chNum <= 17
      ? 'Part IV'
      : chNum <= 21
      ? 'Part V'
      : 'Part VI';

  const crumbLabel =
    view === 'home'
      ? 'Overview'
      : view === 'sandbox'
      ? 'Chart Sandbox'
      : view === 'roadmap'
      ? '26-Chapter Roadmap'
      : `${partLabel} · Chapter ${String(chNum).padStart(2, '0')}`;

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
          <button type="button" className={`nav-item ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>
            <span className="nav-item-left"><Home size={16} /><span>Overview</span></span>
          </button>

          <button type="button" className={`nav-item ${view === 'sandbox' ? 'active' : ''}`} onClick={() => setView('sandbox')}>
            <span className="nav-item-left"><CandlestickChart size={16} /><span>Chart Sandbox</span></span>
            <span className="nav-badge">Live</span>
          </button>

          <button type="button" className={`nav-item ${view === 'roadmap' ? 'active' : ''}`} onClick={() => setView('roadmap')}>
            <span className="nav-item-left"><Map size={16} /><span>Roadmap &amp; Log</span></span>
            <span className="nav-badge">{state.bookmarks.length + (state.trades?.length ?? 0)}</span>
          </button>

          <div className="nav-section-label" style={{ marginTop: 10 }}>Part I · Foundations</div>
          {PART1_NAV.map((ch) => {
            const Icon = ch.icon;
            const isActive = view === 'chapter' && activeChapter === ch.id;
            const isDone = Boolean(state.progress[ch.id]?.completed);
            return (
              <button key={ch.id} type="button" className={`nav-item ${isActive ? 'active' : ''}`} onClick={() => openChapter(ch.id)}>
                <span className="nav-item-left"><Icon size={15} /><span>{ch.label}</span></span>
                <span className={`nav-badge ${isDone ? 'done' : ''}`}>{isDone ? 'Done' : 'Open'}</span>
              </button>
            );
          })}

          <div className="nav-section-label" style={{ marginTop: 10 }}>Part II · Structure</div>
          {PART2_NAV.map((ch) => {
            const Icon = ch.icon;
            const isActive = view === 'chapter' && activeChapter === ch.id;
            const isDone = Boolean(state.progress[ch.id]?.completed);
            return (
              <button key={ch.id} type="button" className={`nav-item ${isActive ? 'active' : ''}`} onClick={() => openChapter(ch.id)}>
                <span className="nav-item-left"><Icon size={15} /><span>{ch.label}</span></span>
                <span className={`nav-badge ${isDone ? 'done' : ''}`}>{isDone ? 'Done' : 'Open'}</span>
              </button>
            );
          })}

          <div className="nav-section-label" style={{ marginTop: 10 }}>Part III · Liquidity</div>
          {PART3_NAV.map((ch) => {
            const Icon = ch.icon;
            const isActive = view === 'chapter' && activeChapter === ch.id;
            const isDone = Boolean(state.progress[ch.id]?.completed);
            return (
              <button key={ch.id} type="button" className={`nav-item ${isActive ? 'active' : ''}`} onClick={() => openChapter(ch.id)}>
                <span className="nav-item-left"><Icon size={15} /><span>{ch.label}</span></span>
                <span className={`nav-badge ${isDone ? 'done' : ''}`}>{isDone ? 'Done' : 'Open'}</span>
              </button>
            );
          })}

          <div className="nav-section-label" style={{ marginTop: 10 }}>Part IV · POIs</div>
          {PART4_NAV.map((ch) => {
            const Icon = ch.icon;
            const isActive = view === 'chapter' && activeChapter === ch.id;
            const isDone = Boolean(state.progress[ch.id]?.completed);
            return (
              <button key={ch.id} type="button" className={`nav-item ${isActive ? 'active' : ''}`} onClick={() => openChapter(ch.id)}>
                <span className="nav-item-left"><Icon size={15} /><span>{ch.label}</span></span>
                <span className={`nav-badge ${isDone ? 'done' : ''}`}>{isDone ? 'Done' : 'New'}</span>
              </button>
            );
          })}

          <div className="nav-section-label" style={{ marginTop: 10 }}>Part V · MTF Context</div>
          {PART5_NAV.map((ch) => {
            const Icon = ch.icon;
            const isActive = view === 'chapter' && activeChapter === ch.id;
            const isDone = Boolean(state.progress[ch.id]?.completed);
            return (
              <button key={ch.id} type="button" className={`nav-item ${isActive ? 'active' : ''}`} onClick={() => openChapter(ch.id)}>
                <span className="nav-item-left"><Icon size={15} /><span>{ch.label}</span></span>
                <span className={`nav-badge ${isDone ? 'done' : ''}`}>{isDone ? 'Done' : 'New'}</span>
              </button>
            );
          })}

          <div className="nav-section-label" style={{ marginTop: 10 }}>Part VI · Execution</div>
          {PART6_NAV.map((ch) => {
            const Icon = ch.icon;
            const isActive = view === 'chapter' && activeChapter === ch.id;
            const isDone = Boolean(state.progress[ch.id]?.completed);
            return (
              <button key={ch.id} type="button" className={`nav-item ${isActive ? 'active' : ''}`} onClick={() => openChapter(ch.id)}>
                <span className="nav-item-left"><Icon size={15} /><span>{ch.label}</span></span>
                <span className={`nav-badge ${isDone ? 'done' : ''}`}>{isDone ? 'Done' : ch.id === 'ch24' || ch.id === 'ch25' ? 'Open' : 'New'}</span>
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
            <HardDriveDownload size={14} /> Backup / Restore
          </button>
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <div className="topbar-left">
            <div className="mobile-brand"><BrandIcon /><span>SMC Atlas</span></div>
            <div className="topbar-crumb">SMC Atlas / <strong>{crumbLabel}</strong></div>
          </div>

          <div className="topbar-actions">
            {installPrompt && (
              <button type="button" className="btn btn-sm btn-primary" onClick={() => void handleInstall()}>
                <Download size={14} /> Install App
              </button>
            )}
            <button type="button" className="btn btn-icon btn-ghost" onClick={() => setBackupOpen(true)} title="Backup or restore progress" aria-label="Backup or restore progress">
              <HardDriveDownload size={16} />
            </button>
            <button id="theme-toggle-btn" type="button" className="btn btn-icon" onClick={toggleTheme} title={state.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} aria-label="Toggle color theme">
              {state.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        <main className="page-container">
          {view === 'home' && (
            <HomePage
              state={state}
              onNavigate={(v) => {
                if (VALID_IDS.has(v)) openChapter(v);
                else setView(v as View);
              }}
            />
          )}
          {view === 'chapter' && activeChapter === 'ch01' && (
            <Chapter01Page progress={state.progress['ch01']} onSaveProgress={saveChapterProgress('ch01')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch02' && (
            <Chapter02Page progress={state.progress['ch02']} onSaveProgress={saveChapterProgress('ch02')} onNextChapter={() => openChapter('ch03')} />
          )}
          {view === 'chapter' && activeChapter === 'ch03' && (
            <Chapter03Page progress={state.progress['ch03']} onSaveProgress={saveChapterProgress('ch03')} onOpenSandbox={() => openChapter('ch04')} />
          )}
          {view === 'chapter' && activeChapter === 'ch04' && (
            <Chapter04Page progress={state.progress['ch04']} onSaveProgress={saveChapterProgress('ch04')} onNextChapter={() => openChapter('ch05')} />
          )}
          {view === 'chapter' && activeChapter === 'ch05' && (
            <Chapter05Page progress={state.progress['ch05']} onSaveProgress={saveChapterProgress('ch05')} onNextChapter={() => openChapter('ch06')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch06' && (
            <Chapter06Page progress={state.progress['ch06']} onSaveProgress={saveChapterProgress('ch06')} onNextChapter={() => openChapter('ch07')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch07' && (
            <Chapter07Page progress={state.progress['ch07']} onSaveProgress={saveChapterProgress('ch07')} onNextChapter={() => openChapter('ch08')} />
          )}
          {view === 'chapter' && activeChapter === 'ch08' && (
            <Chapter08Page progress={state.progress['ch08']} onSaveProgress={saveChapterProgress('ch08')} onOpenSandbox={() => openChapter('ch09')} />
          )}
          {view === 'chapter' && activeChapter === 'ch09' && (
            <Chapter09Page progress={state.progress['ch09']} onSaveProgress={saveChapterProgress('ch09')} onNextChapter={() => openChapter('ch10')} />
          )}
          {view === 'chapter' && activeChapter === 'ch10' && (
            <Chapter10Page progress={state.progress['ch10']} onSaveProgress={saveChapterProgress('ch10')} onNextChapter={() => openChapter('ch11')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch11' && (
            <Chapter11Page progress={state.progress['ch11']} onSaveProgress={saveChapterProgress('ch11')} onNextChapter={() => openChapter('ch12')} />
          )}
          {view === 'chapter' && activeChapter === 'ch12' && (
            <Chapter12Page progress={state.progress['ch12']} onSaveProgress={saveChapterProgress('ch12')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch13' && (
            <Chapter13Page progress={state.progress['ch13']} onSaveProgress={saveChapterProgress('ch13')} onNextChapter={() => openChapter('ch14')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch14' && (
            <Chapter14Page progress={state.progress['ch14']} onSaveProgress={saveChapterProgress('ch14')} onNextChapter={() => openChapter('ch15')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch15' && (
            <Chapter15Page progress={state.progress['ch15']} onSaveProgress={saveChapterProgress('ch15')} onNextChapter={() => openChapter('ch16')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch16' && (
            <Chapter16Page progress={state.progress['ch16']} onSaveProgress={saveChapterProgress('ch16')} onNextChapter={() => openChapter('ch17')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch17' && (
            <Chapter17Page progress={state.progress['ch17']} onSaveProgress={saveChapterProgress('ch17')} onNextChapter={() => openChapter('ch18')} />
          )}
          {view === 'chapter' && activeChapter === 'ch18' && (
            <Chapter18Page progress={state.progress['ch18']} onSaveProgress={saveChapterProgress('ch18')} onNextChapter={() => openChapter('ch19')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch19' && (
            <Chapter19Page progress={state.progress['ch19']} onSaveProgress={saveChapterProgress('ch19')} onNextChapter={() => openChapter('ch20')} />
          )}
          {view === 'chapter' && activeChapter === 'ch20' && (
            <Chapter20Page progress={state.progress['ch20']} onSaveProgress={saveChapterProgress('ch20')} onNextChapter={() => openChapter('ch21')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch21' && (
            <Chapter21Page progress={state.progress['ch21']} onSaveProgress={saveChapterProgress('ch21')} onNextChapter={() => openChapter('ch22')} />
          )}
          {view === 'chapter' && activeChapter === 'ch22' && (
            <Chapter22Page progress={state.progress['ch22']} onSaveProgress={saveChapterProgress('ch22')} onNextChapter={() => openChapter('ch23')} />
          )}
          {view === 'chapter' && activeChapter === 'ch23' && (
            <Chapter23Page progress={state.progress['ch23']} onSaveProgress={saveChapterProgress('ch23')} onNextChapter={() => openChapter('ch24')} />
          )}
          {view === 'chapter' && activeChapter === 'ch24' && (
            <Chapter24Page progress={state.progress['ch24']} onSaveProgress={saveChapterProgress('ch24')} onNextChapter={() => openChapter('ch25')} />
          )}
          {view === 'chapter' && activeChapter === 'ch25' && (
            <Chapter25Page trades={state.trades ?? []} progress={state.progress['ch25']} onSaveProgress={saveChapterProgress('ch25')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'chapter' && activeChapter === 'ch26' && (
            <Chapter26Page progress={state.progress['ch26']} onSaveProgress={saveChapterProgress('ch26')} onOpenSandbox={() => setView('sandbox')} />
          )}
          {view === 'sandbox' && (
            <SandboxPage
              theme={state.theme}
              defaultSymbol={state.defaultSymbol}
              defaultTimeframe={state.defaultTimeframe}
              onChangeDefaults={handleChangeDefaults}
              onAddBookmark={handleAddBookmark}
              onLogTrade={handleLogTrade}
            />
          )}
          {view === 'roadmap' && (
            <RoadmapPage state={state} onOpenChapter={openChapter} onDeleteBookmark={handleDeleteBookmark} onDeleteTrade={handleDeleteTrade} onOpenBackup={() => setBackupOpen(true)} />
          )}
        </main>
      </div>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        <div className="bottom-nav-inner">
          <button type="button" className={`bottom-tab ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>
            <Home size={18} /><span>Home</span>
          </button>
          <button type="button" className={`bottom-tab ${view === 'chapter' ? 'active' : ''}`} onClick={() => setView('chapter')}>
            <BookOpen size={18} /><span>Ch. {chNum}</span>
          </button>
          <button type="button" className={`bottom-tab ${view === 'sandbox' ? 'active' : ''}`} onClick={() => setView('sandbox')}>
            <CandlestickChart size={18} /><span>Chart</span>
          </button>
          <button type="button" className={`bottom-tab ${view === 'roadmap' ? 'active' : ''}`} onClick={() => setView('roadmap')}>
            <Compass size={18} /><span>Book</span>
          </button>
        </div>
      </nav>

      {backupOpen && <BackupModal state={state} onImport={(next) => setState(next)} onClose={() => setBackupOpen(false)} />}
    </div>
  );
}
