# DESIGN.md — read this before touching any code

## Direction

**Editorial scrollytelling with a restrained UI.** A visual essay you read top to bottom, one idea per
screen, with the calm of a well-made product UI. Text does most of the work. Each screen gets at most
one visual: the product, shown working, framed like a screenshot.

Visuals live only in `src/styles.css`. Words live only in `src/story.json`. Logic lives in the components.

## Type

| Use                       | Face                        | Notes                                  |
|---------------------------|-----------------------------|----------------------------------------|
| Headlines                 | **Fraunces** 500–600        | One per screen, large                  |
| Body and UI               | **Inter** 400 / 500 / 600   | Body 18px, line-height 1.6             |
| Scores, counts, dates     | Inter, `tabular-nums`       | Key stats in the accent                |
| Command or data output    | **JetBrains Mono** 14px     | Only inside dark terminal blocks       |

- No tiny all-caps labels. Labels are sentence case, 14–15px, secondary color.
- Status labels (Working / Simulated / Assumed) are sentence case too.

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

- Text column: max 680px, centered. Figures may run to 880px.
- 80px+ vertical space between the story, the figure and the "who / what / next" strip.
- Journey rail across the top, always. The account chip slides to the current stage.
- The figure is one framed block: 1px `#E5E2DC` border, 8px radius, white surface, nothing else.
  Sections inside it are separated by 1px dividers, not nested cards.
- Data as plain tables and simple horizontal bars, labels left-aligned.
- Data output (the CRM change log) is a dark terminal block.
- Definitions sit as an aside under the text, not as tooltips.
- No card grids. Stacks into one column on phones, 16px side gutters, no sideways scroll.

## Motion

- Subtle only: hover states on buttons and toggles, 180–240ms fades.
- Two moments that explain something: the account chip moving along the rail, the signal clock draining.
- `prefers-reduced-motion`: everything instant. No parallax, no bounce, no scroll-jacking.

## Copy (unchanged rules)

- Plain words, real nouns, every GTM term defined the first time it appears.
- Banned: unlock, supercharge, seamless, revolutionize, next-gen, game-changer, "AI-powered" as a badge.
- No invented metrics, no fake people, no real-looking emails or phone numbers.
- Inline markup in `story.json`: `**bold**`, `{src:id}`, `{assumed:id}`, `{sim}`, `{term:id}`.

## Every-evening check

Screenshot every screen at 1440px and 390px wide and look at them side by side.
