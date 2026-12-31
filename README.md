# Cozy Sort
A mobile-first four-level household sorting puzzle. Open dist/index.html using a local HTTP server (ES modules require HTTP). No runtime dependencies or backend. Hosted through GitHub Pages.
- Tap the top item of each pile; buried items cannot be removed until the items covering them are collected. Matching items go into the three active targets; others use the five holding slots.
- Completed targets reveal the next target, and matching stored objects transfer automatically.
- Finish the table to win; a full tray after transfers loses.
- Four themed rooms: Sunny apartment (50 objects, pannable 900×1200 room), Cozy study (60), Marble island (84), Playroom rug (112). The first room is larger than the visible play area: drag in all directions, use the room overview, and tap collectible items. Two optional free Find hints per attempt. Other three rooms preserve the prior layouts. Tap a level number to jump to a room for playtesting. Art is original vector artwork.
- Run `npm test` to verify all four fixed top-down winning routes, minimum tray pressure, buried-item locks, storage failure, reset and object conservation.
- dist/model.js contains level data and the pure game rules; dist/art.js the illustrations; dist/game.js the UI.
