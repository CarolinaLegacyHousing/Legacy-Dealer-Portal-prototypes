# Notes for Claude

Read this first when continuing the project in a new chat or in Claude Code.

## What this is
Redesign prototypes for legacydealers.com, the page where Legacy Housing dealers download marketing files. The owner works in Legacy's marketing team and reviews the prototypes with colleagues. `README.md` has the file map.

## Decisions already made
- Every prototype loads `shared/brand.css` and `shared/data.js`. Change a color or a home there, never in one prototype. The drawn pictures inside prototypes 2 and 3 have their colors written in, so update those too if a brand color changes.
- Folder names match the current portal exactly. Do not rename them.
- Prototype 3 must keep the current layout: 18 boxes, same order, three columns, centered names. Catalogs appears twice on purpose, because dealers are used to both spots.
- Never draw arrows, frames or lines over a photo of a home. Badges go in open sky.
- Pictures are drawn in brand colors. No emojis: they look different on every device.
- Plain, friendly words. No jargon.

## Look and feel
Follow `docs/design-system.md`. In short: Roboto Slab for headlines, Roboto for everything else; mostly white, then Legacy Blue and Navy, with Yellow as the accent; white text on small buttons only over Navy, never over Yellow.

## Technical notes
- No framework and no build step. Paths are relative, so the project runs from any folder or from GitHub Pages.
- The board loads each prototype in an iframe named `lh-hub`. `shared/save.js` uses that name to pass downloads up to `index.html`.
- As a claude.ai artifact, `index.html` needs the `downloads` capability. Anywhere else a normal browser download is used.
- To republish as an artifact, publish every path in `files.json`, keeping the folders.
- Check 390, 760 and 1440 pixels wide after a change.

## Still open
See `docs/launch-checklist.md`.
