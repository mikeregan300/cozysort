# Cozy Sort
A mobile-first two-level household sorting puzzle. Open dist/index.html using a local HTTP server (ES modules require HTTP). No runtime dependencies or backend. Hosted with Sites.
- Tap the top item of each pile; buried items cannot be removed until the items covering them are collected. Matching items go into the three active targets; others use the five holding slots.
- Completed targets reveal the next target, and matching stored objects transfer automatically.
- Finish the table to win; a full tray after transfers loses.
- Level 1 has 32 items in eight four-deep piles; level 2 has 60 items in ten six-deep piles. Art is original vector artwork.
- Run `npm test` to verify both fixed top-down winning routes, minimum tray pressure, buried-item locks, storage failure, reset and object conservation.
- dist/model.js contains level data and the pure game rules; dist/art.js the illustrations; dist/game.js the UI.
