# Cozy Sort
A mobile-first two-level household sorting puzzle. Open dist/index.html using a local HTTP server (ES modules require HTTP). No runtime dependencies or backend. Hosted with Sites.
- Tap exposed objects. Matching items go into the three active targets; others use the five holding slots.
- Completed targets reveal the next target, and matching stored objects transfer automatically.
- Finish the table to win; a full tray after transfers loses.
- Level 1 has 24 items; level 2 has 50. Art is original vector artwork.
- Run `npm test` to verify both fixed top-down winning routes, storage failure, reset and object conservation.
- dist/model.js contains level data and the pure game rules; dist/art.js the illustrations; dist/game.js the UI.
