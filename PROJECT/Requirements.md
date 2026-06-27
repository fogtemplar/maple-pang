# Requirements — Maple Pang

## Coding Patterns

- Function components with hooks; no class components (React)
- Vanilla JS for game engine (IIFE pattern in `public/maple-pang/game.js`)
- Style via Tailwind utility classes in JSX; custom CSS for game and leaderboard dialog
- Server code in TypeScript under `server/src/`

## Features Implemented

- **Maple Pang Game**: Bubble-shooter puzzle with MapleStory monster sprites, 7 areas, 70 stages, boss fights
- **Leaderboard System**: Global rankings via Agent8 GameServer collections. Score submission with nickname and stage. Top 20 display. Player's best rank tracking.
- **Server Module**: TypeScript server with `submitScore`, `getTopRankings`, `getMyBestRank` functions using `$global.addCollectionItem` and `$global.getCollectionItems`

## Known Issues / Constraints

- Leaderboard module uses `<script type="module" src="/src/leaderboard-ui.ts">` which works in Vite dev mode. For production, the leaderboard module needs to be built and placed in the public directory.
- Game and React app are separate pages (redirect pattern)
- `@agent8/gameserver` used via `GameServer.getInstance()` singleton
