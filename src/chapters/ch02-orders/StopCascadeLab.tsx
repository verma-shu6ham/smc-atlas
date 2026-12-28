import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

const STEPS_SSL = [
  {
    title: '1. Retail Longs Enter Above Support',
    desc: 'Many traders buy near 100 and place their Stop-Loss just underneath the obvious low at 98.0.',
  },
  {
    title: '2. Price Dips Into 98.0 (Stop Cluster)',
    desc: 'Remember: a Long’s Stop-Loss is actually a hidden Market SELL order waiting at 98.0.',
  },
  {
    title: '3. Stop Cascade Fires Downward',
    desc: 'Forced Market Sells cascade through thin bids, spiking price rapidly to 95.8 in a single sharp wick.',
  },
  {
    title: '4. Large Limit Buys Absorb & Reclaim',
    desc: 'A big institutional Limit BUY sitting below 98 absorbs all that forced selling at a discount — price snaps back above 99.',
  },
];

const STEPS_BSL = [
  {
    title: '1. Retail Shorts Enter Below Resistance',
    desc: 'Traders short near 100 and stack their Stop-Losses right above the obvious high at 102.0.',
  },
  {
    title: '2. Price Pokes Above 102.0 (Stop Cluster)',
    desc: 'A Short’s Stop-Loss is actually a hidden Market BUY order — plus breakout traders jump in buying too.',
  },
  {
    title: '3. Stop Cascade Spikes Upward',
    desc: 'Forced Market Buys wipe thin Ask offers above 102, creating a sudden upward liquidity wick to 104.2.',
  },
  {
    title: '4. Large Limit Sells Absorb & Drop',
    desc: 'A large institutional Limit SELL fills against all those forced buyers — price collapses back inside below 100.',
  },
];

export function StopCascadeLab() {
  const [side, setSide] = useState<'ssl' | 'bsl'>('ssl');
  const [step, setStep] = useState(1);

  const steps = side === 'ssl' ? STEPS_SSL : STEPS_BSL;
  const cur = steps[step - 1];

  const switchSide = (next: 'ssl' | 'bsl') => {
    setSide(next);
    setStep(1);
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <div className="panel-title">What a Triggered Stop-Loss Actually Does</div>
          <div className="panel-sub">Step through the mechanics behind every liquidity sweep wick</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <div className="segmented">
            <button type="button" className={`seg-btn ${side === 'ssl' ? 'active' : ''}`} onClick={() => switchSide('ssl')}>
              Long Stops (SSL)
            </button>
            <button type="button" className={`seg-btn ${side === 'bsl' ? 'active' : ''}`} onClick={() => switchSide('bsl')}>
              Short Stops (BSL)
            </button>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => setStep((s) => (s < 4 ? s + 1 : 1))}
          >
            <Play size={13} />
            {step < 4 ? `Next (${step}/4)` : 'Replay'}
          </button>
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => setStep(1)} aria-label="Reset cascade">
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div style={{ padding: '16px', background: 'var(--bg-subtle)', overflowX: 'auto' }}>
        <svg viewBox="0 0 640 240" style={{ width: '100%', minWidth: 480, height: 'auto', display: 'block', maxHeight: 270 }} aria-label="Stop loss cascade diagram">
          {side === 'ssl' ? (
            <>
              {/* Support / SSL line */}
              <line x1={30} y1={130} x2={610} y2={130} stroke="var(--accent)" strokeWidth={1.6} strokeDasharray="5 4" />
              <text x={604} y={122} textAnchor="end" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">
                Support Low (98.0) — Long Stops Below
              </text>

              {/* Stop pool dots */}
              {step >= 1 && (
                <g opacity={step >= 3 ? 0.25 : 1}>
                  {[110, 150, 190, 230, 270].map((x) => (
                    <circle key={x} cx={x} cy={150} r={5.5} fill="var(--bear-soft)" stroke="var(--bear)" strokeWidth={1.5} />
                  ))}
                  <text x={338} y={154} fill="var(--bear)" fontSize="11" fontWeight="600">
                    Stop-Loss = Market SELL
                  </text>
                </g>
              )}

              {/* Prior price bars */}
              <line x1={110} y1={72} x2={110} y2={128} stroke="var(--bear)" strokeWidth={2.5} />
              <rect x={100} y={78} width={20} height={36} fill="var(--bear)" rx={3} />
              <line x1={160} y1={82} x2={160} y2={126} stroke="var(--bull)" strokeWidth={2.5} />
              <rect x={150} y={88} width={20} height={26} fill="var(--bull)" rx={3} />
              <line x1={210} y1={76} x2={210} y2={122} stroke="var(--bear)" strokeWidth={2.5} />
              <rect x={200} y={82} width={20} height={28} fill="var(--bear)" rx={3} />

              {/* Step 2: touch 98.0 */}
              {step >= 2 && (
                <g>
                  <line x1={260} y1={96} x2={260} y2={138} stroke="var(--bear)" strokeWidth={2.5} />
                  <rect x={250} y={100} width={20} height={32} fill="var(--bear)" rx={3} />
                </g>
              )}

              {/* Step 3: cascade wick below */}
              {step >= 3 && (
                <g>
                  <line x1={310} y1={120} x2={310} y2={208} stroke={step === 4 ? 'var(--bull)' : 'var(--bear)'} strokeWidth={3} />
                  <rect
                    x={300}
                    y={step === 4 ? 104 : 132}
                    width={20}
                    height={step === 4 ? 22 : 66}
                    fill={step === 4 ? 'var(--bull)' : 'var(--bear)'}
                    rx={3}
                  />
                  <rect x={270} y={196} width={196} height={24} rx={5} fill="var(--bull-soft)" stroke="var(--bull-border)" />
                  <text x={368} y={212} textAnchor="middle" fill="var(--bull)" fontSize="11" fontWeight="700">
                    Resting Limit BUY Absorbs Pool
                  </text>
                </g>
              )}

              {/* Step 4: snap back */}
              {step >= 4 && (
                <g>
                  <line x1={360} y1={62} x2={360} y2={114} stroke="var(--bull)" strokeWidth={2.5} />
                  <rect x={350} y={66} width={20} height={42} fill="var(--bull)" rx={3} />
                  <line x1={410} y1={34} x2={410} y2={76} stroke="var(--bull)" strokeWidth={2.5} />
                  <rect x={400} y={38} width={20} height={32} fill="var(--bull)" rx={3} />
                  <text x={440} y={56} fill="var(--bull)" fontSize="12" fontWeight="700">
                    Reclaimed Above 98!
                  </text>
                </g>
              )}
            </>
          ) : (
            <>
              {/* Resistance / BSL line */}
              <line x1={30} y1={110} x2={610} y2={110} stroke="var(--accent)" strokeWidth={1.6} strokeDasharray="5 4" />
              <text x={604} y={126} textAnchor="end" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">
                Resistance High (102.0) — Short Stops Above
              </text>

              {step >= 1 && (
                <g opacity={step >= 3 ? 0.25 : 1}>
                  {[110, 150, 190, 230, 270].map((x) => (
                    <circle key={x} cx={x} cy={90} r={5.5} fill="var(--bull-soft)" stroke="var(--bull)" strokeWidth={1.5} />
                  ))}
                  <text x={338} y={94} fill="var(--bull)" fontSize="11" fontWeight="600">
                    Stop-Loss = Market BUY
                  </text>
                </g>
              )}

              <line x1={110} y1={112} x2={110} y2={170} stroke="var(--bull)" strokeWidth={2.5} />
              <rect x={100} y={124} width={20} height={38} fill="var(--bull)" rx={3} />
              <line x1={160} y1={114} x2={160} y2={162} stroke="var(--bear)" strokeWidth={2.5} />
              <rect x={150} y={126} width={20} height={26} fill="var(--bear)" rx={3} />
              <line x1={210} y1={118} x2={210} y2={166} stroke="var(--bull)" strokeWidth={2.5} />
              <rect x={200} y={128} width={20} height={28} fill="var(--bull)" rx={3} />

              {step >= 2 && (
                <g>
                  <line x1={260} y1={102} x2={260} y2={146} stroke="var(--bull)" strokeWidth={2.5} />
                  <rect x={250} y={108} width={20} height={32} fill="var(--bull)" rx={3} />
                </g>
              )}

              {step >= 3 && (
                <g>
                  <line x1={310} y1={32} x2={310} y2={120} stroke={step === 4 ? 'var(--bear)' : 'var(--bull)'} strokeWidth={3} />
                  <rect
                    x={300}
                    y={step === 4 ? 114 : 42}
                    width={20}
                    height={step === 4 ? 22 : 66}
                    fill={step === 4 ? 'var(--bear)' : 'var(--bull)'}
                    rx={3}
                  />
                  <rect x={270} y={20} width={190} height={24} rx={5} fill="var(--bear-soft)" stroke="var(--bear-border)" />
                  <text x={365} y={36} textAnchor="middle" fill="var(--bear)" fontSize="11" fontWeight="700">
                    Resting Limit SELL Absorbs Pool
                  </text>
                </g>
              )}

              {step >= 4 && (
                <g>
                  <line x1={360} y1={126} x2={360} y2={182} stroke="var(--bear)" strokeWidth={2.5} />
                  <rect x={350} y={132} width={20} height={42} fill="var(--bear)" rx={3} />
                  <line x1={410} y1={164} x2={410} y2={212} stroke="var(--bear)" strokeWidth={2.5} />
                  <rect x={400} y={170} width={20} height={36} fill="var(--bear)" rx={3} />
                  <text x={440} y={192} fill="var(--bear)" fontSize="12" fontWeight="700">
                    Rejected Back Below 102!
                  </text>
                </g>
              )}
            </>
          )}
        </svg>
      </div>

      <div style={{ padding: '16px 18px', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{cur.title}</div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{cur.desc}</p>
      </div>
    </div>
  );
}
