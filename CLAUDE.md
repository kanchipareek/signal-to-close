# CLAUDE.md

Read `DESIGN.md` before touching any code. Words live in `src/story.json`, visuals in `src/styles.css`.

## Style rule

Dark theme (the default): no gradients, no drop shadows, no rounded-xl cards - hairline borders and spacing do the separating. Dates and numbers in monospace.

- Headlines are Red Hat Display 700 in both themes (Instrument Serif was tried and rejected).
- Light theme keeps the v12 look (white panels, soft shadows, faint wash, magenta results). Don't flatten it.
- Dark: cool near-black `#08090A`, never `#000000`. Pink (`--now`) is for Today and the active step only, never a background.
- `src/styles.css` is two halves scoped by `[data-stc="light"]` / `[data-stc="dark"]`; layout changes go in both.
- The hatch on "Assumed" labels is the one allowed pattern: it carries meaning.

## Content rules

- Never present the demo as Tractor Supply's or Grid Dynamics' real process. Label everything Working, Simulated or Assumed.
- No real contact details for any real person, and no invented names for buying-group people.
- Never use Tractor Supply's or Grid Dynamics' brand colours or logos.
