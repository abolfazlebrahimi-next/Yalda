# شاهنامه‌باز | نبرد قهرمانان — Yalda Multiplayer Quiz by LUKO

A production-ready, real-time multiplayer Persian Yalda quiz game: instant nickname entry, random online duels with server-side matchmaking, private family rooms with invite codes, synchronized question delivery, server-authoritative scoring, a global Elo leaderboard, isolated family-room leaderboards, shareable result cards, and optional parent lead capture.

«شب یلدا، وقت قهرمان شدنه!»

---

## 1. Stack

| Layer | Technology | Why |
| --- | --- | --- |
| Frontend | Next.js 16 (App Router) + React 19, custom CSS | fast, RTL-first, no heavy UI deps |
| Realtime | Socket.IO (WebSocket + polling fallback) | survives weak Iranian mobile networks |
| REST | Express mounted on the same HTTP server | one process, one port (3000) |
| Database | SQLite (better-sqlite3, WAL) | zero-config persistence; swap to Postgres by replacing `server/db.js` |
| Fonts | Vazirmatn (self-hosted woff2, 264 KB total) | no CDN dependency, works behind filtered networks |

Everything runs from a **single Node process on port 3000** (`server.js`): pages via Next.js, `/api/*` via Express, realtime via Socket.IO — same origin, proxy-friendly.

## 2. Run

```bash
npm install
cp .env.example .env          # set ADMIN_TOKEN (required for /admin)
npm run dev                   # development (hot reload)
# production:
npm run build && npm start
```

Open `http://localhost:3000`. Health probe: `GET /api/health`.

## 3. Feature map (P0–P2)

- **P0** landing + nickname entry (persisted locally) — `app/page.jsx`
- **P0** random real-time matchmaking (FIFO queue, real players only) — `server/engine.js` `joinQueue/createDuelMatch`
- **P0** private family rooms with 6-char invite codes + QR + invite link — `app/family/*`
- **P0** synchronized 10-question rounds (same questions & deadlines for all players) — `duelStateFor/roomStateFor`
- **P0** server-authoritative scoring (100 pts + ≤30 speed bonus; answers validated server-side, correct answers never sent before submission) — `submitDuelAnswer/submitRoomAnswer`
- **P0** global duel leaderboard (Elo + wins, top 100, pagination, my-rank) — `app/leaderboard`, `GET /api/leaderboard`
- **P0** independent family leaderboard (live in-game + preserved final ranking) — `room_results` table
- **P1** result screens, rematch, share cards (canvas 1080×1920 + Web Share API), mobile-first responsive UI, persistent identity (localStorage UUID)
- **P2** parent lead capture (`POST /api/leads`, dedupe + consent), admin panel (`/admin`), animations, stats

## 4. Editing the 30 questions

- Initial bank: `data/questions.json` — seeded into SQLite on first boot (only when the `questions` table is empty).
- Live editing: **`/admin`** panel (token = `ADMIN_TOKEN` env). Edit text/options/correct answer/explanation/category/difficulty, add questions, **disable** bad questions (they stop appearing in matches instantly), delete.
- The game never reads `questions.json` at runtime after seeding — content and code are fully decoupled.

## 5. How matchmaking works

1. Client connects Socket.IO and registers `{playerId, nickname}` (playerId = random UUID kept in `localStorage`).
2. `duel:queue:join` → FIFO queue (in-memory Map, TTL 120 s, cancellable). Players can't join while in a match/room; a player is never paired with themselves (one live session per playerId — a second tab replaces the first and the old socket is disconnected).
3. As soon as two live players are queued, a match is created atomically: 10 random active questions picked from SQLite, rows written to `matches` + `match_participants`.
4. Server-driven phases: `intro (4.2s) → question (15s) → reveal (4.2s) → … → finished`. Both clients receive `duel:state` snapshots including `phaseEndsAt` + `serverTime` so countdowns stay in sync despite latency.
5. Answers are submitted via socket with ack; duplicates/late/invalid submissions are rejected. When both answered (or the deadline passes) the server reveals the correct answer and awards points.
6. Finish: score → fewer-unanswered → faster-total-time → draw. Elo (K=32) + wins/losses/points are written transactionally to `players`; the global leaderboard is a query over `players` — family scores never touch it.
7. Disconnects: queue removal is immediate; mid-match there is a 25 s grace to reconnect (refresh is safe — same playerId resumes the match automatically). After grace the player is marked abandoned, remaining questions count as unanswered, the opponent plays on, and the abandoned player loses. If both vanish, the match is aborted (no stats).

## 6. How family rooms work

- Create → 6-char code from an unambiguous alphabet (`room_codes`), capacity 10, min 2 to start; host-only start.
- Join by code or invite link (`/family?code=XXXXXX`) or QR. Everyone sees the lobby (participants, connection dots, host crown).
- Start (host) → same synchronized phases as duels; every participant answers independently; live scores broadcast on every answer; final ranking persisted to `room_results` (isolated from the global leaderboard).
- Host transfer on host disconnect; auto-close of dead lobbies (10 min empty) and stale rooms (30 min after restart); finished rooms can be restarted by the host.
- Room access is validated on every event — outsiders can't answer, watch or manipulate another room.

## 7. Database schema (SQLite — `data/yalda.db`)

| Table | Purpose |
| --- | --- |
| `players` | identity, Elo, wins/losses/draws, matches, points, correct/total answers |
| `questions` | bank (options JSON, correct answer, explanation, category, difficulty, active flag) |
| `matches` / `match_participants` | duel records + per-player results |
| `answers` | every submitted answer (unique per match/player/question — prevents duplicates) |
| `family_rooms` / `room_participants` | rooms + live participants |
| `room_results` | preserved final ranking per finished family game |
| `leads` | parent phone (unique), consent flag, nickname |

Indexes on the leaderboard ordering; transactions around all multi-row writes.

## 8. Environment variables

| Var | Required | Notes |
| --- | --- | --- |
| `PORT` | no (default 3000) | |
| `ADMIN_TOKEN` | **yes in prod** | admin panel is disabled (503) without it |
| `NEXT_PUBLIC_LUKO_URL` | no | CTA target, default `https://luko.ir` |
| `PUBLIC_BASE_URL` | no | used inside share cards |
| `DB_PATH` | no | SQLite file location |

Never commit `.env`. There are no other secrets — the game has no third-party API dependencies.

## 9. Deployment

**Published (2026-12-17): https://shahnameh-baz-34k5.zai-ai.site** via ZCode Sites — single Node process, stage in `.zcode-site/stage/` (built artifacts + linux-x64 prod `node_modules`, no dev deps).

1. Provision Node ≥ 20; `npm ci && npm run build`.
2. `NODE_ENV=production ADMIN_TOKEN=… npm start` (serves everything on one port; put any reverse proxy in front).
3. SQLite writes to `data/` — mount a persistent volume. For horizontal scaling, replace `server/db.js` with Postgres and move engine state to Redis/pub-sub (out of scope for the single-node MVP).
4. `GET /api/health` for uptime probes.
5. On ZCode Sites the SQLite file lives under `/data`, which is **ephemeral: leaderboard/rooms/leads reset whenever the instance restarts**. The cloud `ADMIN_TOKEN` is baked into `start.sh`. `DELETE /api/admin/players` (admin-gated) resets all gameplay data — players, matches, results — while keeping questions and leads.

## 10. Testing

`node scripts/qa-test.mjs` (against a running server) simulates 20+ real socket clients and asserts the full matrix: matchmaking, identical question sequences, no answer leakage, scoring/winner consistency, leaderboard writes, queue cancel/timeout, simultaneous joins, disconnect/abandon flows, family-room lifecycle, cross-room isolation, duplicate answers, invalid codes, lead validation/dedupe, admin auth & question toggling, and self-pairing protection.

## 11. Known limitations

- In-memory realtime state (queue, live matches/rooms) — single-node only; scaling needs Redis/Postgres-backed coordination.
- SQLite is not multi-writer; fine for campaign traffic on one host.
- Questions are an initial AI draft — review via `/admin` before wide release.
- Share card uses canvas; Web Share with files works on mobile Chromium/Safari, desktop falls back to copy/download.
- Matchmaking waits for a real opponent by design — there are no bots; a "no opponent" state is shown instead of a fake match.
