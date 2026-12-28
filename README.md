# SMC Atlas — Interactive Visual SMC Book (PWA)

An installable, offline-friendly Progressive Web App for learning Smart Money Concepts chapter by chapter on both laptop and mobile — **zero billing, zero login wall, zero backend server required.**

## Features (Phase 1 / v0.1)
- **Chapter 1 — Anatomy of a Candlestick & Price Delivery**
  - Interactive OHLC morphing lab with live body/wick ratio meter and auction story
  - `1H = four 15m` timeframe compression visualizer across 4 scenarios
  - Visual common traps & 3-second objective reading rules
  - 3 interactive click-on-chart Spot-It drills + 5-question checkpoint quiz
- **Multi-Symbol Chart Sandbox (`TradingView Lightweight Charts` v5)**
  - **Live public feeds (zero API key):** `BTC/USD`, `ETH/USD`, `SOL/USD` via Coinbase Exchange REST
  - **Offline snapshot datasets:** `XAU/USD`, `EUR/USD`, `NIFTY 50` (clearly labeled `SNAPSHOT`)
  - Blind bar-by-bar **Replay Mode** (`Prev` / `Play` / `Next` / `Restart`)
  - Hover/tap **OHLC + Wick/Body Anatomy Inspector**
  - Composable **Chapter Detectors** tray (`Ch. 1 Rejection Wicks` active + upcoming Ch. 3–15 slots)
  - Offline observation notes / bookmarks
- **26-Chapter Master Roadmap & Progress Backup**
  - Complete 6-part, 26-chapter, 3-appendix tracker
  - Light / Dark theme toggle
  - JSON **Export / Import Backup** to carry progress between laptop and phone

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
