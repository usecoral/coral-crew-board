# Crew Board

A crew room for your agents: a dark green board beside the terminal with a card per agent, a header strip with buttons that turn the board, and a "Today" tally under the sidebar. One mod draws all three blocks.

## What it holds

- `layouts/crew-board.json`, API 2. The root is a row:
  - a column: Coral's sidebar, and under it a block `today` (132 pt) holding the mod with `props: { "role": "today" }`;
  - a column: Coral's top bar over a row of a stack `board` (300 pt, showing `wall`) with two faces, `wall` (`role: "wall"`) and `shift` (`role: "shift"`), and a column with a block `strip` (44 pt, `role: "header"`) over Coral's canvas.
- `mods/crew-board/`: `mod.json` (`slots: ["window"]`, API 1) and `view.js`. It reads only `project` and `agents`, and runs nothing.

## The mod

Colors: ground `#0E1C19`, ink `#DDEFE8`, dim `#7FA39A`, mint `#6FE3B4`; needs you `#F5B14C`, working `#619EFF`, done mint. Labels are mono 11 pt medium in mint, in capitals.

- **wall**: "CREW" and "N on shift". A card per agent (radius 10, a faint white fill, a mint hairline): a dot in its state's color, its name (13 pt semibold), its state on the right in mono, and its title under it, dim. At the foot: "N cheers from this block" and a Cheer button that counts (the count is this block's own state).
- **header**: "CREW BOARD", the project's name, "N need you" in amber, and three buttons: Crew (`layout.select` the stack `board` to `wall`), Done (`layout.select` to `shift`), Today (`layout.toggle` the block `today`).
- **shift**: "DONE" and "N finished", then each done agent's name and title.
- **today**: "TODAY", then Done, Waiting on you (amber), Working, each with its count in mono, and a spacer so the ground reaches the foot.
- The view also draws a few roles for other layouts: `title`, `head` (the header without buttons) and `status` (one line for a thin strip).

## Check

- The Done button turns the board to finished agents, Crew turns it back, Today hides and shows the tally.
- Each block's Cheer count is its own.
