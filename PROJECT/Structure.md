# Structure — Maple Pang

## `/src/main.tsx`
Entry point. Mounts `<App />` into `#root` via `createRoot`, wrapped in `StrictMode`. Imports `index.css`.

## `/src/App.tsx`
Root component. Redirects to the Maple Pang game at `./maple-pang/index.html`.

## `/src/App.css`
Component-scoped styles for `App` (root layout: max-width, centered, padded).

## `/src/index.css`
Global stylesheet — Tailwind `base`, `components`, `utilities` directives only.

## `/src/assets.json`
Asset manifest. Empty (`{ "images": {} }`) in the baseline template.

## `/src/leaderboard.ts`
GameServer client module for leaderboard. Exports functions: `connect()`, `submitScore()`, `getTopRankings()`, `getMyBestRank()`, `isConnected()`, `getAccount()`. Uses `GameServer.getInstance()` singleton pattern.

## `/src/leaderboard-ui.ts`
Leaderboard UI module for vanilla JS game integration. Creates DOM-based modal dialog with score submission form, top rankings list, and player's best rank display. Exposes `showLeaderboard(score?, stage?)` and `hideLeaderboard()` on `window`. Loaded via `<script type="module">` in the game HTML.

## `public/maple-pang/index.html`
Game HTML page. Contains the Maple Pang puzzle shooter game UI: canvas, HUD stats, overlay system. Loads leaderboard module via `<script type="module" src="/src/leaderboard-ui.ts">`.

## `public/maple-pang/game.js`
Vanilla JS game engine (IIFE). Bubble-shooter mechanics, monster sprites, stage progression, boss fights. Calls `window.showLeaderboard(score, stage)` on leaderboard button click. Sets `window.__leaderboardRetry` for "Play Again" flow.

## `public/maple-pang/style.css`
Game styles including leaderboard dialog (`.lb-*` classes).

## `server/src/server.ts`
Agent8 GameServer server code. Functions:
- `ping()`, `getMyAccount()`, `updateScore()` (base)
- `submitScore(score, nickname, stage)` — adds ranking entry to "rankings" collection
- `getTopRankings()` — returns top 20 by score desc
- `getMyBestRank()` — returns player's best score and rank
- `getMyAllRankings()` — returns all player's rankings sorted by score desc

## `server/test/server.test.ts`
Tests for all server functions including leaderboard submit/retrieval flow.

## `public/maple-pang/assets/`
Game assets: monster sprites, maps, sounds, BGM, damage fonts, effects.
