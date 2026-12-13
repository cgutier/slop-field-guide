# Slop Field Guide

A visual reference and agent-ready lexicon of 46 patterns that make AI-generated interfaces, copy, writing, and slides read as slop. Runs locally and offline as a static web app, a native macOS app, a CLI, and an MCP server — with zero runtime dependencies.

**Live web guide:** https://cgutier.github.io/slop-field-guide/

![Slop Field Guide demo: toggling "Show the tell" to highlight AI slop patterns, inspecting "Do this instead" guidance in the detail view, marking spotted patterns, and copying a fix brief for an AI agent](assets/demo.gif)

## Quick start

### Browser (any OS, no build required)

Browse the live guide at https://cgutier.github.io/slop-field-guide/, or clone the repo and open `index.html` directly in your browser — no server or build step needed.

### Homebrew (macOS & Linux)

```bash
brew install cgutier/tap/slop-field-guide
```

This installs the `slop` CLI and MCP server onto your `PATH`, and on macOS also compiles **Slop Field Guide.app** locally (requires Xcode Command Line Tools). To launch the Mac app from Spotlight or `slop open`:

```bash
mkdir -p ~/Applications
ln -sf "$(brew --prefix slop-field-guide)/Slop Field Guide.app" ~/Applications/
```

Then open the guide from Spotlight, Launchpad, or a terminal:

```bash
slop open             # open the guide
slop open eyebrows    # jump straight to a pattern
```

### From source

**macOS app + CLI** (requires macOS 13+, Xcode Command Line Tools, and Python 3):

```bash
git clone https://github.com/cgutier/slop-field-guide.git
cd slop-field-guide
./mac/build.sh
```

This regenerates `data.js` and `LEXICON.md`, compiles **Slop Field Guide.app**, installs it to `~/Applications`, and symlinks `bin/slop` to `~/.local/bin/slop`. Pass `--no-install` to build into `build/` only.

**CLI only** (any OS with Python 3):

```bash
git clone https://github.com/cgutier/slop-field-guide.git
cd slop-field-guide
mkdir -p ~/.local/bin
ln -sf "$(pwd)/bin/slop" ~/.local/bin/slop
```

Make sure `~/.local/bin` is on your `PATH` (for example, `export PATH="$HOME/.local/bin:$PATH"` in `~/.zshrc` or `~/.bashrc`).

## Using the visual guide

Every pattern includes a hand-built HTML/CSS illustration (`specimens/`) that isolates just that pattern against neutral placeholder context. Hover any illustration, or press `T` (**Show the tell**), to highlight what to look for.

- **Groups:** Type, Labels & ornaments, Boxes, lines & density, Color, light & texture, Motion, Voice & claims, Interface copy.
- **Working on:** Filter by medium (web design, UI copy, writing, code, slides & docs, imagery).
- **Search:** Press `/` (or `⌘F` in the Mac app) to search, `Esc` to clear.
- **Detail view:** Click any card for the tell, how to spot it, why it reads as slop, and what to do instead. Use `←` `→` to step through patterns, `T` to show the tell, `S` to mark as spotted, and `C` to copy a fix note for an agent.
- **Fix briefs:** Mark multiple patterns as spotted, then click **Copy fix brief** to copy a combined prompt for your coding or writing agent. Spotted marks and preferences persist between launches.
- **Display:** Switch card density (`S` / `M` / `L`) and theme (match system, light, or dark) in the sidebar. In the Mac app, `⌘L` opens `LEXICON.md`.

## Using with AI agents

All agent interfaces read from the same `data/patterns.json` (zero external dependencies, Python 3 stdlib only):

### MCP server (stdio)

Run `slop mcp` (or `/path/to/bin/slop mcp`) as a stdio MCP server.

For Claude Code (if installed via Homebrew, or pass `/path/to/bin/slop` instead of `slop`):

```bash
claude mcp add --scope user slop-field-guide -- slop mcp
```

Tools exposed:

| Tool | What it does |
| --- | --- |
| `search_slop_patterns` | Find patterns by keywords, group, or medium; no arguments lists all |
| `get_slop_pattern` | Full entry for one or more patterns (by id or name) |
| `get_slop_lexicon` | The whole lexicon, or one group, as Markdown |
| `slop_fix_brief` | Turn found pattern ids into a ready-to-paste fix brief |
| `open_in_slop_guide` | Open the guide at a pattern so the user can see its illustration |

Every pattern is also exposed as an MCP resource at `slop://pattern/<id>`, along with `slop://lexicon`.

### CLI

```bash
slop list -g ornaments          # one line per pattern: id, name, tell
slop search gradient            # patterns mentioning every word
slop show eyebrows "made up stats"
slop brief eyebrows tags-pills  # fix brief, ready to paste
slop lexicon                    # everything as Markdown
```

Add `--json` to `list`, `search`, `groups`, and `show` for structured output.

### Markdown file

`LEXICON.md` contains the full lexicon as plain Markdown — ready to paste into a prompt or reference from project agent instructions.

## Project structure

- `data/patterns.json` — single source of truth for patterns and groups.
- `tools/build.py` — regenerates `data.js` (for offline browser use) and `LEXICON.md` from `data/patterns.json`.
- `index.html`, `app.js`, `styles.css` — standalone web app.
- `specimens/` — hand-built 600×400 HTML/CSS illustrations (one file per group). `_base.js` provides the shadow-DOM engine and `data-tell="box|text|dot|glyph|line|area"` callouts.
- `fonts/fonts.css` — embedded Latin subsets of Instrument Serif and Inter (SIL OFL 1.1; see `fonts/OFL.txt`), used only in the typography specimens.
- `bin/slop` — CLI and stdio MCP server (Python 3, no dependencies).
- `mac/` — native macOS WebKit wrapper (`main.swift`), procedural app icon (`icon.swift`), and build script (`build.sh`).

## Editing patterns

Edit `data/patterns.json`, then regenerate the derived files and run the test suite:

```bash
python3 tools/build.py
python3 tools/test.py
```

The CLI and MCP server read `data/patterns.json` directly (with `LEXICON.md` for full-lexicon output); re-run `./mac/build.sh` if you also want to update the installed macOS app.

## Attribution

The pattern catalog and many of the observations in `data/patterns.json` draw from and expand on public lists shared by:

- **Charles Liu** (`@charles.unemployed`) — [YouTube Short](https://youtube.com/shorts/0ykMDuBjiKc) and [Instagram Reel](https://www.instagram.com/reel/DgF9OjDxYKD/)
- **birep** (`@birep`) — [GitHub Gist](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb)

Each entry in `data/patterns.json` links back to its original source. All HTML/CSS illustrations in `specimens/` were built specifically for this project.

## License

- Code and guide content: [MIT License](LICENSE).
- Embedded specimen fonts (**Instrument Serif** and **Inter** in `fonts/fonts.css`): [SIL Open Font License 1.1](fonts/OFL.txt).
