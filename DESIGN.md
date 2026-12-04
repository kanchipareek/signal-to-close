# DESIGN.md — read this before touching any code

## Direction

**One continuous scroll, like a visual essay, with figures as dense as a well-made product UI.**
The whole case file is a single article: story text, then the figure, then the text that follows it.
The only navigation is a 2px progress line fixed at the very top, with a marker for each of the 8
stages (`01 ICP`, `02 Signal` ...). No tab bar, no back/next footer.

Visuals live only in `src/styles.css`. Words live only in `src/story.json`. Logic lives in the components.

## Type: two typefaces, Linear-style

| Style            | Face                    | Used for                                                     |
|------------------|-------------------------|--------------------------------------------------------------|
| Everything       | **Inter** 400 / 500 / 600 | Headlines (600, -0.02em, 40–48px desktop), body (18px / 1.6), figure text (13px), buttons |
| Numbers and labels | **JetBrains Mono**    | Numbers, code, terminal output, tiny labels                  |

- No serif anywhere. No third face.
- Tiny labels: 11px, uppercase, tracked 0.08em, secondary grey. One treatment everywhere.

## Figure density (Linear)

- Figure base text 13px / 18px. Rows about 32px. Hairline row borders (ink at 8%).
- Generous padding inside the figure (24–28px), zero wasted space inside rows.
- Tables never look like HTML tables: no browser borders, no bold header cells, left-aligned labels.
- Every number in a figure is mono.

## Color: light, one accent, everything else neutral

Light, but not cream. Warm beige and cream grounds have become a tell of AI-built sites, and pure
white everywhere glares and gives cards nothing to lift off. So: a neutral near-white canvas with a
hair of cool (it sits with the indigo), pure white cards, near-black ink.

| Role                    | Value                      |
|-------------------------|----------------------------|
| Canvas                  | `#F6F7F9`, with a faint indigo glow at the top and behind each figure |
| Cards, drawer, seats    | `#FFFFFF`, hairline border, soft two-layer shadow |
| Headlines               | `#0E0F14`                  |
| Content text            | `#1C1D22`                  |
| Labels, dates, not-yet states | `#5E6068` (the only other text level) |
| Borders and hairlines   | ink `rgba(16,18,27,.09)`   |
| Accent (buttons, bars)  | `#5E6AD2`                  |
| Accent as text (links, key numbers) | `#4C58C2` (6.3:1 on white) |
| Terminal / change log   | stays dark: `#15161B`      |

- Two text levels only: bright for content, medium for labels. No third grey.
- Every screen has exactly one filled primary button. Once its point is made, it becomes "Next: …".
- No `#000` anywhere. No glassmorphism, no emoji, no decorative icons.
- Never borrow Tractor Supply's or Grid Dynamics' brand colors or logos.

## Labels: told apart by shape, not color

| Label      | Meaning                                  | Look                                   |
|------------|------------------------------------------|----------------------------------------|
| Working    | It actually runs in this app             | Solid light fill, dark text            |
| Simulated  | Sample data acting like the real thing   | Dashed outline                         |
| Assumed    | A reasonable guess that needs confirming | Grey hatch, solid outline, "?" opens what to confirm |
| source     | A public fact                            | Accent text link, opens the sources drawer |

## Layout

- Text column max 680px, centered. Figures may run to 880px. Sections are 160px apart.
- The figure is one framed block: white card, 1px hairline border, 8px radius, soft shadow. Sections inside it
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
