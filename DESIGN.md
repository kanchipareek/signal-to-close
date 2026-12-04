# DESIGN.md — read this before touching any code

## Direction

**A deal desk walking a founder through one account.** The page behaves like a transit line: the
account is a token moving along eight stations inside a 90-day window. A sticky band at the top holds the brand, the 90-day clock and the route. Each step below is the story on the left (sticky)
next to the live product screen on the right, so the interactive part is always on screen.

Visuals live only in `src/styles.css`. Words live only in `src/story.json`. Logic lives in the components.

## The rule

**No gradients, no drop shadows, no rounded-xl cards - hairline borders and spacing do the separating.
Headings in a distinctive font, dates and numbers in monospace.** (Also in `CLAUDE.md`.) The only
`repeating-linear-gradient` left is the hatch on "Assumed" labels: it carries meaning, not decoration.

## What we avoid, on purpose

Research on machine-made pages (see the 2026 "AI slop" guides) lists the same tells. None of them are here:
purple accents and glows, Inter everywhere, tiny tracked uppercase mono labels, a small line above every
headline, `01 / 02 / 03` numbering, soft shadows, gradient washes, big rounded cards, centred everything.

## Type: serif headlines, sans text, mono figures

| Style       | Face                     | Used for                                                  |
|-------------|--------------------------|-----------------------------------------------------------|
| Headlines   | **Instrument Serif** 400 | 66px start, 46px steps, the brand, the clipping headline  |
| Everything else | **Red Hat Text** 400/500/600 | Body 16.5px / 1.6, product screens 14px, labels 12-13px sentence case |
| Figures     | **Red Hat Mono** 400/500 | Dates, scores, counts and the clock; never words          |

## Color: cool near-black, one pink

Dark is the default. The palette follows the cool near-black used by well-known dark SaaS products (Linear's
publicly reported `#08090A` canvas, `#F7F8F8` ink, `#D0D6E0` / `#8A8F98` text levels). Those values come
from third-party write-ups, not an official spec. Light mode is the same idea, cool and neutral.

| Role                     | Dark (default) | Light     |
|--------------------------|----------------|-----------|
| Ground and panels        | `#08090A`      | `#FBFBFC` |
| Sunken areas             | `#0F1011`      | `#F3F4F6` |
| Selected row or column   | `#191A1B`      | `#ECEDF0` |
| Ink (headlines, strong)  | `#F7F8F8`      | `#0F1011` |
| Content text             | `#D0D6E0`      | `#26282C` |
| Secondary                | `#8A8F98`      | `#5F636B` |
| Hairline / strong line   | `#222326` / `#34363B` | `#E4E5E9` / `#C9CBD1` |
| Links (sources)          | `#9BA3EE`      | `#4450C4` |
| Pink: Today and the active step only | `#FF4F8B` | `#C8105A` |
| Primary button           | ink fill, ground text | ink fill, ground text |

- Separation is a 1px hairline or spacing. No `box-shadow` anywhere; radius is 4px.
- Pink means "now": the Today notch on the timeline, the Today row, the Today line on the swimlanes, the
  current station on the route. Never a background, never decoration. Selection and results are ink.
- The signature detail is the timeline's pink Today notch. Keep it.
- Every text pairing passes WCAG AA in both themes (checked by script).
- The theme lives on our own attribute, `data-stc`, set before first paint. Colors never depend on
  `color-scheme` or `data-theme`. Dark until the viewer flips the switch; the choice is remembered on that device.
- Every screen has exactly one filled primary button. Once its point is made, it becomes "Next: ...".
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
- "What happens / who acts / what each side sees next" lives in the journey swimlanes, once, for every step:
  steps across, people down, a filled dot where someone acts, an open dot where the buyer only receives,
  and a Today line. Picking a step opens what the seller and the buyer each see.
  Each step repeats only "Who acts", as one line under its story. The buyer view shows what the buyer sees.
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

## Every click shows its result where you clicked

- Contacts: the five steps, the Run button, a "Step N changed" note and the record it touched sit in one block.
  The tab under it (Contacts / CRM record / Change log) switches to whatever the step just changed.
- Outreach: a mail client. Touches on the left with "Next touch" under them, the message on the right.
  Every sourced line in the draft is underlined; pointing at a line or its reason lights up both.
- Signal: a slider scores the same news on any date. Marks for release day, today, the day it drops below 70,
  and NRF. The trigger fires once, on day one; the slider shows why it would not fire on old news.
- Buying group: the map and the seat you tapped, side by side.

## Dates: real, read against today

The dates are the real ones (the 21 Oct release is a public, dated fact). The page reads them against the
viewer's own date: the start screen shows today's day of the 90, days left and days to NRF, and puts a Today
line on the timeline. The clock in the band says how long ago, or how far ahead, each step is. Steps before
today are "what the system would have done by now"; steps after are the plan.

## Motion

- Sections rise and fade in once as they reach the screen (story first, product screen 120ms later). Anything on
  screen at load, or landed on by a deep link, is never hidden. The state is a `data-reveal` attribute, not a
  class, because React rewrites `className` when the active step changes.
- Scores, counts and the deal value count up the first time they are seen, then glide to each new value; the
  bars fill with them. The real value is always in the page for screen readers.
- The start timeline draws its 90-day bar, then drops in the Today line.
- The token slides between stations and the clock bar fills; hover states on buttons, seats and rows.
- `prefers-reduced-motion`: everything instant. No parallax, no scroll-jacking.

## Copy (unchanged rules)

- Plain words, real nouns. Banned: unlock, supercharge, seamless, revolutionize, next-gen, game-changer.
- No invented metrics, no fake people, no real-looking emails or phone numbers.
- Inline markup in `story.json`: `**bold**`, `{src:id}`, `{assumed:id}`, `{sim}`, `{term:id}`.

## Every-evening check

Screenshot every screen at 1440px and 390px, in light and dark, and look at them side by side.
