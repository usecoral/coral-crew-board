# Crew Board

A crew room for your agents: a dark green board beside the terminal with a card per agent, a header strip that turns the board, and a Today tally under the sidebar.

![Coral Terminal on Crew Board, in Light](preview.png)

In Dark:

![Coral Terminal on Crew Board, in Dark](screenshots/dark.png)

A layout for [Coral Terminal](https://usecoral.app). Real screenshots of Coral Terminal on Crew Board, with Coral's sample projects.

## Install

- Open it in the [gallery](https://usecoral.app/gallery/usecoral/coral-crew-board) and press **Install in Coral**.
- Or paste `https://github.com/usecoral/coral-crew-board` into Coral: **Settings › Mods › Import…**, or ⌘K › **Import from GitHub or herdr…**.

Coral checks it and shows a card before anything is added. **Undo** takes it out.

## What it does

- **Crew**: a card per agent with its state (needs you, working, done) and what it's on.
- **Done**: the agents that finished.
- **Today**: how many are done, waiting on you and working.
- The header's buttons turn the board between Crew and Done, and show or hide Today.
- Coral's own sidebar, top bar, search and needs-you all stay where they are.

## What's inside

- `layouts/crew-board.json`: the sidebar with a Today block under it, a 300 pt board beside the terminal, and a header strip over it.
- `mods/crew-board/`: one mod that draws all three blocks.
- `screenshots/`: the Dark screenshot.
- `RECIPE.md`: the brief an agent can rebuild it from with an empty folder.

## What it can do

Nothing but draw. It reads the agents and project Coral gives every view, and runs no command, reads no file and uses no network.

## Make one like it

Ask your agent in Coral for one like it, or start from [`RECIPE.md`](RECIPE.md).

## License

[MIT](LICENSE)
