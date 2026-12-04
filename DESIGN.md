# DESIGN.md — read this before touching any code

## Direction

**One continuous scroll, like a visual essay, with figures as dense as a well-made product UI.**
The whole case file is a single article: story text, then the figure, then the text that follows it.
The only navigation is a 2px progress line fixed at the very top, with a marker for each of the 8
stages (`01 ICP`, `02 Signal` ...). No tab bar, no back/next footer.

Visuals live only in `src/styles.css`. Words live only in `src/story.json`. Logic lives in the components.

## Type: exactly three styles

| Style                | Face               | Used for                                             |
|----------------------|--------------------|------------------------------------------------------|
| Headline             | **Fraunces** 500   | h1, h2, h3 and the masthead. Nothing else.           |
| Body                 | **Inter** 400–600  | Story text (18px / 1.6), figure text (13px), buttons |
| Data and labels      | **JetBrains Mono** | Numbers, dates, code, terminal output, every label   |

- Labels: 11px, uppercase, tracked 0.08em, secondary color. One treatment everywhere.
- Status labels (WORKING / SIMULATED / ASSUMED) use the same mono label style.

## Figure density (Linear)

- Figure base text 13px / 18px. Rows about 32px. Hairline row borders (`#EFEDE9`).
- Generous padding inside the figure (24–28px), zero wasted space inside rows.
- Tables never look like HTML tables: no browser borders, no bold header cells, left-aligned labels.
- Every number in a figure is mono.

## Color: one accent, everything else neutral

| Role               | Value     |
|--------------------|-----------|
| Background         | `#FAF9F7` |
| Surface (figures)  | `#FFFFFF` |
| Text               | `#1A1A1A` |
| Secondary text     | `#6B6B66` |
| Borders, dividers  | `#E5E2DC` (always 1px solid) |
| Accent             | `#5E6AD2` |
| Terminal block     | `#0D0E12` |

- The accent is for **interactive elements and key stats only**: buttons, links, source links, the
  selected seat, the "you are here" marker, the signal clock, headline numbers. Nothing else gets a color.
- No gradients, no shadows, no glassmorphism, no emoji as icons, no decorative icons.
- Never borrow Tractor Supply's or Grid Dynamics' brand colors or logos.

## Labels: told apart by shape, not color

| Label      | Meaning                                  | Look                                   |
|------------|------------------------------------------|----------------------------------------|
| Working    | It actually runs in this app             | Solid dark fill                        |
| Simulated  | Sample data acting like the real thing   | Dashed outline                         |
| Assumed    | A reasonable guess that needs confirming | Grey hatch, solid outline, "?" opens what to confirm |
| source     | A public fact                            | Accent text link, opens the sources drawer |

## Layout

- Text column max 680px, centered. Figures may run to 880px. Sections are 160px apart.
- The figure is one framed block: 1px `#E5E2DC` border, 8px radius, white surface. Sections inside it
  are separated by 1px dividers, not nested cards.
- The signal clock sits inline at the top of each stage section.
- The CRM change log is a dark terminal block.
- Definitions sit as an aside under the text, not as tooltips.
- Deep links (`#signal`) scroll to the section. Left/right arrow keys jump between sections.
- One column on phones, 16px side gutters, no sideways scroll. On phones the progress line shows
  only the current stage's label.

## Motion

- Subtle only: hover states on buttons and toggles, 180–240ms fades.
- The progress line fills as you scroll. The signal clock drains from stage to stage.
- `prefers-reduced-motion`: everything instant. No parallax, no bounce, no scroll-jacking.

## Copy (unchanged rules)

- Plain words, real nouns, every GTM term defined the first time it appears.
- Banned: unlock, supercharge, seamless, revolutionize, next-gen, game-changer, "AI-powered" as a badge.
- No invented metrics, no fake people, no real-looking emails or phone numbers.
- Inline markup in `story.json`: `**bold**`, `{src:id}`, `{assumed:id}`, `{sim}`, `{term:id}`.

## Every-evening check

Screenshot every screen at 1440px and 390px wide and look at them side by side.
