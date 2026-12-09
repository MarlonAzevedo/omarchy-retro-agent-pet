# Changelog

All notable changes to Retro Agent Pet are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.12.0] - 2026-12-09

### Added

- Seventh built-in companion, Dragon (`dragon`), with animated wings, living tail flame,
  fire-breathing petting animation, 16×16/32×32/64×64 sprites, CLI support (`agent-pet pet dragon`),
  and updated character showcase.
- Four dedicated 192×192 pixel-art frames (`base`, `blink`, `active`, `petted`) for each of the
  seven built-in pets (28 sprites total), replacing runtime clipping/rotation with crisp,
  aligned animations.

### Changed

- Rebuilt Home animations around full 192×192 sprite frames with preloaded image cache,
  48×48 character picker previews, tuned frame cadence, and state effects positioned in clear
  margins outside pet silhouettes.
- Improved the usage-limit (`limit`) animation with stronger alert shake, alternating corner
  alerts, diagonal angry brows, and dedicated Computer screen/LED and Robot antenna alerts.
- Shared a single Omarchy usage collector (`Main.qml`) across multiple monitors on a 5-minute
  refresh cadence instead of duplicating collectors per display.
- Tracked Claude Code and Codex session PIDs and treated stale `working` sessions (> 30 min
  without updates) as idle so orphaned terminals no longer keep the pet animated.

### Fixed

- Set `textFormat: Text.PlainText` across all `Text` elements in `Panel.qml` so untrusted
  session titles, tool metadata, or custom character names can never be parsed as rich text
  (resolves marketplace review finding from #16324).
- Made `agent_pet/hooks.py` honor `XDG_CONFIG_HOME` and `XDG_STATE_HOME` matching `Panel.qml`
  and `agent_pet/cli.py`, ensuring Discreet Mode and notification preferences apply under custom
  XDG directories (resolves marketplace review finding from #16593).
- Kept the legacy canvas permanently hidden for 192×192 built-in pets from initial layout so
  blurry/blocky fallback pixels never flash on load or leak over active states.
- Kept idle breathing and floating `Zz` animation active when daily activity crosses 4 hours
  (`cansado` mood) instead of freezing the pet.

## [0.11.1] - 2026-12-02

### Changed

- Gave all six built-in pets organic blinking and subtle idle life in the 64×64
  Home view (eye highlights, subtle idle motion, and paused timers while the
  panel is closed).
- Replaced placeholder action blocks with crisp pixel-art effects across all
  six pets: floating `ZzZ` while sleeping, musical notes and headphones while
  focusing, pulsing exclamation marks for attention, four-point sparkles and
  fireworks for work and celebrations.
- Added character-specific motion in 64×64: Owl wing flapping anchored at the
  shoulders with petting heart and happy eye arches, Wizard Cat animated tail,
  Dog wagging tail and pulsing petting heart, Axolotl shimmering gills and
  water bubbles, Computer CRT code bar/equalizer and glowing LEDs, and ET
  antenna signal waves.

### Fixed

- Renamed the `Canvas` palette property in `Pet.qml` to `paintPalette` to avoid
  overriding `Item.palette` in Qt 6.
- Stopped the About screen pet from animating when the panel is closed, and
  added Owl to the top-margin animation checks and README character list.

## [0.11.0] - 2026-12-02

### Changed

- Added a pixel art Owl based on the supplied reference, with animated states, blinking,
  and matching previews in the character picker and bar.
- Removed the pet's message balloon and its message-file scans from Home.
- Computer and ET now render with inner padding so their top pixels and animation
  effects stay clear of the panel edge.
- The ET antenna tip is rounded and moved below the sprite edge while the
  Computer keeps its approved artwork.
- Home pets now render at 64×64 with edge-aware outlines, richer shading,
  character details such as cheeks and axolotl gills, and four visual phases
  for work, permission requests, limits, focus, sleep, petting and celebrations.
  The built-in pets have individual natural color palettes and subtle fur,
  skin or metal texture while retaining crisp pixel edges.
- The Axolotl keeps its round eyes and mouth details without a bright stripe
  across the forehead. The Cat has black fur, round yellow eyes, a pointed
  purple hat and cape, whiskers and gold trim, with matching 16×16 and 32×32
  previews. A copied `cat.json` keeps this style. Existing custom character
  files continue to work.
- The Canvas paints adjacent pixels of the same color as a single horizontal
  run to limit drawing work at the higher resolution.

### Fixed

- Opening Omasnap closes the live panel so it does not cover the frozen screenshot.
- Computer petting shows small lightning bolts; Axolotl petting shows water drops.
  Cat petting adds magic sparks, and the Cat blinks while idle or working.
- All five original pets keep their heads and petting effects clear of the
  panel edge in every animation frame.
- The panel no longer reloads the daily summary every second or scans character
  files repeatedly while closed.
- The documented screenshot command now allows reading local character files,
  and the renderer fails if the pets did not load.

## [0.10.1] - 2026-11-30

### Fixed

- The shell no longer spends about 20% CPU while an agent is working: each pet
  is painted by a single `Canvas` instead of one `Rectangle` per pixel (over a
  thousand items for a 32×32 sprite), and the Home pet and character previews
  only animate while the panel is open and their screen is shown.

## [0.10.0] - 2026-11-26

### Changed

- Redesigned all five built-in companions (Computer, Cat, ET, Dog and Axolotl)
  with 1 px outlines, rounded 32×32 silhouettes, three-tone theme-aware shading
  and expressive eyes, plus refreshed `characters.png` and `preview.png`.

### Added

- Dedicated 32×32 detail overlays for petting (happy eyes and heart) and
  celebrations (animated fireworks) when defined by a character.

### Fixed

- Opening the panel now calls `refreshAll(false)` instead of `refreshLimits()`,
  keeping local token counts on the Usage screen fresh (20 s scan cache instead
  of 15 min) while falling back to `refreshLimits()` on older Omarchy builds.
- Daily mood (`animado`, `cansado`, `emburrado`) no longer drops 32×32 character
  details across active states or idle silhouettes; idle moods now recolor only
  eyes and mouth over the detailed 32×32 sprite.

## [0.9.1] - 2026-11-25

### Security

- Setup backups of agent settings are written with the source file's mode before
  any byte lands, instead of copying first and fixing the mode after; another
  local user could read a `0600` settings file in that window.
- Custom characters and messages are size-checked before they are read: the
  panel only loads regular files under 256 KiB (characters) and 64 KiB
  (messages), and no longer re-reads them on every change. `agent-pet pet` skips
  links, special files and oversized characters, so a link to `/dev/zero` no
  longer hangs it.

## [0.9.0] - 2026-11-25

### Added

- Antigravity CLI (`agy`) sessions are followed again. Setup adds a
  `retro-agent-pet` block to `~/.gemini/config/hooks.json` when that folder
  exists; usage and limits come from Omarchy's `agy` collector.

### Fixed

- The `agy` hook writes nothing back: `agy` 1.5 blocks every tool when a
  `PreToolUse` hook answers `{}`, and an empty answer leaves its permissions alone.
- `agy` sessions are saved under the id `agy`, the one Omarchy uses, so hiding
  Antigravity on the Agents screen also hides its sessions.

## [0.8.0] - 2026-11-09

### Added

- Built-in characters now live in JSON files; valid characters and translated
  messages can also be added under the user's configuration directory.
- Petting on the Home screen, daily mood in the face and summary, a message
  balloon, and fireworks for completed sessions, focus rounds and reply milestones.
- `PRIVACIDADE.md` documents local data and removal.
- Axolotl character, with gills that flutter while an agent works, waits for you
  or nears a usage limit. Available in the panel picker and `agent-pet pet axolotl`.

### Changed

- The Robot character is now called ET; its id stays `robot`, so saved choices keep working.
- Messages stay at least a minute before changing with the pet's state, so they
  can be read while an agent works; permission requests and limits still switch
  them right away.

### Fixed

- Character picker previews were blank: each card now draws its own character.
- One agent at its usage limit no longer keeps the pet alarmed: the limit state,
  the blinking bar icon and the tired mood follow the agent selected in the panel,
  so petting works again when another agent is selected.

- The Agentes screen lists only agents with usage data. Omarchy 4.5 sends a record
  for every provider it knows (Copilot, Cursor, DeepSeek, Fireworks…), so installed
  and missing agents were listed together.
- The character picker uses a three-column grid, keeping every name readable when
  the panel scrolls.

## [0.7.0] - 2026-10-28

### Added

- Persistent character picker with live previews on the Agents screen: Computer,
  Cat, Robot and Dog, using theme colors and animated session states.
- Detailed 32×32 pets in the panel, with shading, facial details and character
  features; the bar keeps the readable 16×16 sprites.
- A draggable scrollbar appears when panel content exceeds the available height,
  keeping long session lists accessible with the navigation menu fixed in place.
- Robot animation with antenna lights and moving arms,
  following the other pets: animated while working, waiting for attention or near
  a usage limit; stationary while idle.
- CLI commands for visible-session status (including JSON output), shared focus
  timer controls and character selection, using the panel's configuration and state.

### Changed

- Refresh the marketplace preview with the current panel, focus timer and character
  settings, and show all four companions in the README.

### Fixed

- Align the character picker with the other preferences and widen the panel to
  keep all four character names readable.
- Keep every screen at the same panel size with a fixed bottom menu, scrollable
  content, larger pets on Home and About, and larger Home and Limits gauges.

## [0.6.0] - 2026-10-27

### Added

- **Ativar** button on the Agentes screen: it installs the session hooks
  (`agent-pet setup --yes`, with the same backups), so installing the plugin is a
  single `omarchy plugin add … --enable` and setup is no longer a required step.
  `agent-pet check` reports whether the hooks are installed.
- English and Portuguese. The panel and the "needs you" notification follow the
  system `LANG` (Portuguese for `pt_*`, English otherwise), or the language picked on
  the Agentes screen (`language` in `config.json`).

## [0.5.0] - 2026-10-27

### Removed

- Antigravity CLI (`agy`) support. `agy` 1.4.8 blocked every tool call while the pet
  was installed, and its usage is not collected, so following it was not worth it.
  `agent-pet setup` removes the old `retro-agent-pet` block from
  `~/.gemini/config/hooks.json` (with a backup); run it after updating, or delete the
  block by hand. Antigravity sessions left in `~/.local/state/agent-pet/sessions/`
  (for example after a reboot) can be deleted.

## [0.4.0] - 2026-10-26

### Added

- Antigravity CLI (`agy`) sessions. When `~/.gemini/config/` exists, `agent-pet setup`
  adds a `retro-agent-pet` block to `~/.gemini/config/hooks.json`. Sessions show the
  project, the current tool ("Rodando npm test", "Editando Hero.tsx") and today's
  replies. `agy` has no session-end hook, so a session leaves the panel when the
  `agy` process exits; a resumed conversation (`agy -c`) is picked up on its first
  event. `agy` has no permission hook and Omarchy does not collect its usage, so
  Antigravity never shows as "needs you" and has no limits.

### Fixed

- Notifications without a real request. Claude Code fires `PermissionRequest`
  before auto mode approves a tool, and `idle_prompt` about 60 seconds after every
  reply. Permission is now announced by the `permission_prompt` notification (the
  dialog has waited about six seconds), `PermissionRequest` is ignored in the
  `auto`, `bypassPermissions` and `dontAsk` modes, and `idle_prompt` no longer counts
  as attention. Codex is unchanged.
- An Antigravity turn that ended in an error (for example, an exhausted quota) or
  was cancelled counted as a completed reply.
- The Antigravity hook always exits with 0: an error there could block the tool in
  `agy` when the state folder cannot be written.
- Codex `SessionEnd` is installed without `async`, which Codex ignored with a warning
  in `/hooks`. Running `agent-pet setup` again fixes existing installs.
- README and setup now say that Codex asks to trust new or changed hooks when a new
  session starts ("Trust all and continue"); `/hooks` only shows their state.

## [0.3.0] - 2026-10-25

### Added

- Focus timer (pomodoro) on the Início screen: 25/5 or 50/10, pause, resume and
  stop, minutes next to the bar icon and a notification at each step.
- Discreet mode on the Agentes screen: no notifications and no blinking icon.
- Keyboard shortcut instructions (`omarchy-shell shell toggle`).

## [0.2.0] - 2026-10-25

### Changed

- Renamed to Retro Agent Pet; the plugin id did not change.

### Added

- About screen with version, license and credits.

## [0.1.0] - 2026-10-25

### Added

- First public version: Claude Code and Codex sessions through hooks, a pixel-art
  retro computer on the bar, and the Início, Sessões, Limites, Uso, Pedido and
  Agentes screens, with usage and limits from Omarchy's own collectors.

[Unreleased]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.12.0...HEAD
[0.12.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.11.1...v0.12.0
[0.11.1]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.11.0...v0.11.1
[0.11.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.10.1...v0.11.0
[0.10.1]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.10.0...v0.10.1
[0.10.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.9.1...v0.10.0
[0.9.1]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/5be276e...v0.4.0
[0.3.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/50e8ff6...5be276e
[0.2.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/compare/caa2d9d...50e8ff6
[0.1.0]: https://github.com/MarlonAzevedo/omarchy-retro-agent-pet/commit/caa2d9d
