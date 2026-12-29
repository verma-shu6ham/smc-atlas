# SMC Atlas — Interactive Visual SMC Book (PWA)

An installable, offline-friendly Progressive Web App for learning Smart Money Concepts chapter by chapter on both laptop and mobile — **zero billing, zero login wall, zero backend server required.**

## Features (v0.8.3 — All 26 Chapters Live)
- **26 Interactive Chapters Across 6 Parts (Zero Joke Quizzes, ≥80% Pass Gate)**
  - **Part I — Foundations (Ch. 01–03):** OHLC morphing + `1H = 4×15m` compression, order book / Stop-Limit / NSE SL-M ban (`NSE/FAOP/49677`), confirmed swing pivots (`+n` lag visible)
  - **Part II — Market Structure (Ch. 04–08):** Trend sequences, BOS, CHoCH/MSS, internal vs. external layers, strong vs. weak levels
  - **Part III — Liquidity (Ch. 09–12):** BSL/SSL, EQH/EQL pools, inducement traps, sweeps vs. runs
  - **Part IV — POIs & Ranges (Ch. 13–17):** Displacement, FVG (`BISI`/`SIBI`, 50% CE, `xFVG` vs. `IFVG`), Order Blocks (Mean Threshold + raw `xOB`), Breakers vs. Mitigation, Premium/Discount & OTE (`61.8%–78.6%`, `70.5%` sweet spot)
  - **Part V — Time, News & Context (Ch. 18–21):** IST/UTC session clock (US/UK DST + Dec 7, 2026 NSE CAS 2.0 & F&O `15:45 IST`), red-folder release schedule (CPI/NFP/FOMC/RBI), Top-Down MTF, Power of 3 AMD (`OLHC` vs. `OHLC`)
  - **Part VI — Execution & Honesty Labs (Ch. 22–26):** Entry models, invalidation/SL/TP + partial-scaling blended R math, 100-path Monte Carlo & position sizing (`leverage`/lot warning), Backtest Stats dashboard (by Setup, Regime, Session, Symbol), and SMC vs. 20-bar Breakout / Random Coin-Flip baseline audit
- **Multi-Symbol Chart Sandbox (`TradingView Lightweight Charts` v5)**
  - **Live + paginated Coinbase history (zero API key):** `BTC/USD`, `ETH/USD`, `SOL/USD` (`240b` | `1.2k` | `2.4k`, with explicit `CACHED` offline badge — never masked as `LIVE`)
  - **Weekday-aligned offline fallback snapshots:** `XAU/USD`, `EUR/USD`, `NIFTY 50` (clearly labeled `SNAPSHOT`)
  - **Blind Paper-Trade Replay Mode:** `Long` / `Short` / `Pass`, `maxRevealedIndex` peek-rewind lock, SL-first + bar-open gap fills, fee drag in R, regime jumps (`Rnd`/`Chop`/`Whip`/`Trend`)
  - **Zero-leak MTF Peek & IST/UTC session shading** (`LDN/NY` + `NSE IST`), 9 composable chapter detectors (off by default, honest failed zones kept visible)
- **Offline Progress, Mobile Drawer & Backup**
  - Responsive desktop sidebar + mobile chapter picker drawer (`<= 860px`) + iOS safe-area PWA layout
  - Strictly validated JSON **Export / Import Backup** with replacement confirmation

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploy to Render (Free Static Site — Never Sleeps)
1. Push this folder to a new GitHub repository.
2. On [Render](https://dashboard.render.com/), click **New → Static Site** and select your repo.
3. Render automatically reads `render.yaml`, or use these settings:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
   - **Rewrite Rule:** `/*` → `/index.html`
4. Open the `https://*.onrender.com` link on your phone:
   - **Android Chrome:** Menu → *Install app*
   - **iOS Safari:** Share → *Add to Home Screen*

## Adding Future Chapters
Each chapter plugs in cleanly without modifying core shell code:
1. Create a pure detector module in `src/detectors/` implementing `SmcDetector`.
2. Register it in `src/detectors/registry.ts`.
3. Create the chapter lab folder under `src/chapters/chXX-.../`.
4. Flip the chapter status from `'planned'` to `'active'` in `src/chapters/registry.ts`.
