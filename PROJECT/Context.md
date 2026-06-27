# Context — Maple Pang

## Project Overview

Maple Pang is a bubble-shooter puzzle game featuring MapleStory monster sprites. The player shoots colored monster bubbles to match 3+ of the same color, clearing the board and advancing through stages. The game spans 7 themed areas with 70 stages, including boss fights every 10 stages.

The React app (`src/App.tsx`) serves as a launch page that redirects to the game. The game itself runs as a vanilla JS canvas application in `public/maple-pang/`.

A leaderboard system uses the Agent8 GameServer for persistent global rankings.

## Tech Stack

- **Framework**: React 18, React DOM
- **Build / Lang**: Vite, TypeScript
- **Styling**: Tailwind CSS + custom CSS
- **Game Engine**: Vanilla JS Canvas
- **Server**: @agent8/gameserver-node (TypeScript structured project in `server/`)
- **Multiplayer/Online**: @agent8/gameserver (GameServer client for leaderboard)

## Critical Memory

- The game HTML is in `public/maple-pang/` and served as static, but loads a Vite-processed module (`/src/leaderboard-ui.ts`) via `<script type="module">`
- GameServer uses singleton pattern: `GameServer.getInstance()`
- Server uses `$global.addCollectionItem("rankings", ...)` for score persistence
- Leaderboard button in the game calls `window.showLeaderboard(score, stage)` exposed by `leaderboard-ui.ts`
