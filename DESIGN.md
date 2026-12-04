# DESIGN.md — read this before touching any code

## Direction

**A deal desk walking a founder through one account.** The page behaves like a transit line: the
account is a token moving along eight stations inside a 90-day window. A sticky oxford-blue band at the
top holds the brand, the 90-day clock and the route. Each step below is the story on the left (sticky)
next to the live product screen on the right, so the interactive part is always on screen.

Visuals live only in `src/styles.css`. Words live only in `src/story.json`. Logic lives in the components.

## What we avoid, on purpose

Research on machine-made pages (see the 2026 "AI slop" guides) lists the same tells. None of them are here:
indigo/purple accents and glows, Inter everywhere, tiny tracked uppercase mono labels, a small line above
every headline, `01 / 02 / 03` numbering, big soft shadows, cream with a serif, centred everything.

## Type: one family, three cuts

| Style       | Face                     | Used for                                                  |
|-------------|--------------------------|-----------------------------------------------------------|
| Headlines   | **Red Hat Display** 700  | 38px steps, 52px start, -0.02em, big result numbers       |
| Everything else | **Red Hat Text** 400/500/600 | Body 16.5px / 1.6, product screens 14px, labels 12–13px sentence case |
| Figures     | **Red Hat Mono** 400/500 | Dates, scores and figures only; never words               |

## Color: both themes, same idea

| Role                     | Light       | Dark        |
|--------------------------|-------------|-------------|
| Ground                   | `#FFFFFF`   | `#070F26`   |
| Panels                   | `#FFFFFF` + 1px line | `#0D1833` + 1px line |
| Ink (headlines, strong)  | `#0B1430`   | `#F2F4FA`   |
| Content text             | `#1B2337`   | `#DCE1EE`   |
| Secondary (the only other level) | `#566079` | `#9BA6C0` |
| Band (masthead)          | `#0B1F4B`   | `#0B1F4B`   |
| Magenta: "now" and the result number | `#C8175F` | `#FF6A9A` |
| Blue: sources and selection | `#1F45B5` | `#93B2FF`   |
| Primary button           | oxford fill, white text | near-white fill, oxford text |

- Magenta means one thing: where the account is now, or the number that matters. Never decoration.
- Every text pairing passes WCAG AA in both themes (checked by script).
- Theme follows the viewer's system until they flip the switch in the band; the choice is remembered on that device.
- Every screen has exactly one filled primary button. Once its point is made, it becomes "Next: …".
- Never borrow Tractor Supply's or Grid Dynamics' brand colors or logos.

## Labels: told apart by shape, sentence case

| Label      | Meaning                                  | Look                                   |
|------------|------------------------------------------|----------------------------------------|
| Working    | It actually runs in this app             | Solid ink fill                         |
| Simulated  | Sample data acting like the real thing   | Dashed outline                         |
| Assumed    | A reasonable guess that needs confirming | Hatch, solid outline, "?" opens what to confirm |
| source     | A public fact                            | Underlined blue link, opens the source |

## Layout

- Content up to 1400px with `max(4vw, 16px)` gutters. Story column 380px, product screen takes the rest.
- Below 1180px the story stacks above the screen. Below 760px the band slims: dots only, current step named.
- The journey and the fine-print screens are wide tables, so they stack (story above, table full width).
- "What happened / who acted / what each side sees next" runs as three columns under every step: it is
  the brief's own sentence.
- The CRM change log is a dark terminal block in both themes.

## Three ways to drive it

- **Seller / Buyer switch** in the band. In buyer view every step's screen becomes Tractor Supply's inbox
  and calendar on that step's date, built from the same drafts (`src/screens/BuyerInbox.jsx`), with a tally:
  steps done by the seller against messages the buyer has had. The first four steps read "Nothing yet".
  Engagement keeps its screen: it is already the buyer's side.
- **Presenter mode**: P or the Present button. Story text and strips hide, each step fills the screen, and
  the right arrow runs the screen's filled button until it becomes "Next", then moves on. Esc exits.
  The whole demo walks with the right arrow alone (34 presses, checked by script).
- **The action to click**: on the step you are reading, the filled button carries a soft magenta ring.
  It stops on hover, and is a still ring under reduced motion.

## Motion

- The token slides between stations and the clock bar fills; hover states on buttons, seats and rows.
- `prefers-reduced-motion`: everything instant. No parallax, no scroll-jacking.

## Copy (unchanged rules)

- Plain words, real nouns. Banned: unlock, supercharge, seamless, revolutionize, next-gen, game-changer.
- No invented metrics, no fake people, no real-looking emails or phone numbers.
- Inline markup in `story.json`: `**bold**`, `{src:id}`, `{assumed:id}`, `{sim}`, `{term:id}`.

## Every-evening check

Screenshot every screen at 1440px and 390px, in light and dark, and look at them side by side.
