# DESIGN.md — read this before touching any code

## The idea in one sentence

**An account case file.** A well-kept dossier someone built for this one deal: paper, ink, stamps,
margin notes, a timeline. Not a SaaS dashboard.

If a screen could belong to any other product, it is wrong.

## Type

- Headlines: **Fraunces**, large, used sparingly (one per screen).
- Body: **IBM Plex Sans**, 17–18px, line length about 65 characters.
- Data, dates, badges, scores, record fields: **IBM Plex Mono**. Facts should look like records.
- Size jumps of about 3x between headline and body. Two weights max per font.
- Banned: Inter, Roboto, Space Grotesk, Poppins, system-ui as the visible face.

## Colour — roles, not shades

| Role        | Token          | Value     |
|-------------|----------------|-----------|
| Paper       | `--paper`      | `#F3EFE6` |
| Surface     | `--card`       | `#FAF8F2` |
| Ink         | `--ink`        | `#1D1C1A` |
| Ink, quiet  | `--ink-2`      | `#5C574E` |
| Rule lines  | `--rule`       | `#CFC8B8` |
| Accent      | `--rust`       | `#B4441C` |
| Assumed     | `--amber`      | `#A87A12` |

- Rust is used **only** for the signal and the "you are here" marker (and the signal clock).
- No gradients. No drop shadows. 1px rules and spacing instead.
- Never borrow Tractor Supply's or Grid Dynamics' brand colours or logos. It could look official,
  and the brief says: don't present a concept as the prospect's actual process.

## Badges — shape, not just colour

| Badge       | Meaning                                    | Look                                         |
|-------------|--------------------------------------------|----------------------------------------------|
| WORKING     | It actually runs in this app               | Solid ink fill, paper-coloured mono text     |
| SIMULATED   | Sample data acting like the real thing     | Dashed 1px ink outline                       |
| ASSUMED     | A reasonable guess that needs confirming   | Diagonal hatch, amber edge, "?" that opens what to confirm |

A real, public fact is never badged. It gets a small `source` link that opens the sources drawer.

## Layout

- Journey rail across the top, always: ICP → Signal → Buying group → Contacts → Outreach →
  Event → Engagement → Close or retarget. The account chip slides to the current stage.
- Each screen: two uneven columns. Story left (~40%), artifact right (~60%): the CRM record,
  the email, the map.
- Margin notes for definitions, like a book. Not tooltips everywhere. Tap works on phones.
- One full-width moment per screen at most. **No 3-card rows.**
- Bottom strip on every screen: *what just happened · who acted · what the buyer or seller sees next*.
- Stacks into one column under 900px. 16px side gutters on phones. No horizontal scroll.

## Motion

- 150–250ms, ease-out, UI changes only.
- Two signature moments only: the account chip moving along the rail, and the signal clock draining.
- `prefers-reduced-motion`: everything instant.
- No parallax, no scroll-jacking, no confetti.

## Copy

- Plain words, short lines, real nouns: "Tractor Supply", "21 Oct", "Fahim Siddiqui, CTDO".
- Every label says what it means for the seller ("Owner: account executive. Next: draft intro by Fri").
- Banned: unlock, supercharge, seamless, revolutionize, next-gen, game-changer, "AI-powered" as a badge.
- No emoji. No lorem ipsum. No stock or AI-generated images. No icon kit (no Lucide, no shadcn defaults).
- Define every GTM word the first time it appears (GTM, ICP, signal, buying group, CRM, sequence, nurture).
- No invented metrics ("3x pipeline", "40% more replies"). Scores and counts in the app are SIMULATED and badged.
- No fake people. Buying-group seats other than the one public, sourced name are titles only.
- No real-looking emails or phone numbers for real people. Mask everything.

## Where things live

- **All words live in `src/story.json`.** Changing wording never touches layout code.
- Sources, assumptions and the glossary are registries in `story.json`, referenced by id.
- Inline markup in story text: `**bold**`, `{src:id}` (source link), `{assumed:id}` (ASSUMED badge),
  `{sim}` (SIMULATED badge), `{term:id}` (defined term, shows in the margin).

## Every-evening check

Screenshot every screen at desktop (1440px) and phone (390px) width. Look at them side by side.
Fix anything that reads as a template.
