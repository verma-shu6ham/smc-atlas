import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

interface Props {
  title?: string;
  steps: string[];
}

export function TryThisCard({ title = 'Try This (Guided 30-Sec Check)', steps }: Props) {
  const [done, setDone] = useState<Record<number, boolean>>({});

  const toggle = (idx: number) => {
    setDone((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="try-this-bar">
      <div className="try-this-head">
        <Sparkles size={13} />
        <span>{title}</span>
      </div>
      <div className="try-this-steps">
        {steps.map((text, idx) => {
          const checked = Boolean(done[idx]);
          return (
            <button
              key={idx}
              type="button"
              aria-pressed={checked}
              className={`try-step ${checked ? 'checked' : ''}`}
              onClick={() => toggle(idx)}
            >
              <span className="try-step-box" aria-hidden="true">
                {checked ? <Check size={11} /> : idx + 1}
              </span>
              <span className="try-step-text">{text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
