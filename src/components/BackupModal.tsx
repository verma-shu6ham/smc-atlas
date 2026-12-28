import { useRef, useState } from 'react';
import { Download, Upload, X, CheckCircle2, AlertCircle } from 'lucide-react';
import type { AppState } from '../types/curriculum';
import { exportStateJson, parseImportedState } from '../lib/storage';

interface Props {
  state: AppState;
  onImport: (next: AppState) => void;
  onClose: () => void;
}

export function BackupModal({ state, onImport, onClose }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; msg: string } | null>(null);

  const handleExport = () => {
    const json = exportStateJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smc-atlas-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus({ kind: 'ok', msg: 'Backup file downloaded. Import it on your phone or laptop anytime.' });
  };

  const handleFile = async (file: File) => {
    try {
      const text = await file.text();
      const imported = parseImportedState(text);
      onImport(imported);
      setStatus({ kind: 'ok', msg: 'Progress and bookmarks restored successfully.' });
    } catch (err) {
      setStatus({ kind: 'err', msg: err instanceof Error ? err.message : 'Could not read backup JSON.' });
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Backup and Restore">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <div className="panel-title">Progress Backup (Offline)</div>
            <div className="panel-sub">Move your chapters & saved chart notes between laptop and phone</div>
          </div>
          <button type="button" className="btn btn-icon btn-ghost" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div className="panel-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            Your progress is stored directly inside your browser — zero sign-in and zero cost. Use export/import whenever you switch devices.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button type="button" className="btn btn-primary" onClick={handleExport}>
              <Download size={14} /> Export JSON
            </button>
            <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
              <Upload size={14} /> Import JSON
            </button>
          </div>

          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleFile(f);
              e.target.value = '';
            }}
          />

          {status && (
            <div className={`feedback-line ${status.kind === 'ok' ? 'ok' : 'err'}`} style={{ marginTop: 4, display: 'flex', gap: 8, alignItems: 'center' }}>
              {status.kind === 'ok' ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
              <span>{status.msg}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
