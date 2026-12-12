# DESIGN.md — read this before touching any code

## Direction

**A deal desk walking a founder through one account.** The page behaves like a transit line: the
account is a token moving along eight stations inside a 90-day window. A sticky band at the top holds the brand, the 90-day clock and the route. Each step below is the story on the left (sticky)
next to the live product screen on the right, so the interactive part is always on screen.

Visuals live only in `src/styles.css`. Words live only in `src/story.json`. Logic lives in the components.

## Source of truth: Motive GTM brand book v1.0 (Sept 2026)

The demo follows Amit's Motive GTM brand book. Where this file and the brand book disagree, the brand book wins.
The PDF itself stays out of the repo.

- **Logo:** Amit's supplied SVGs, unchanged: `src/assets/logo-lockup-dark.svg` and `-light.svg` in the header (full
  lockup at a 28px wordmark, the p.9 minimum; the product name hides on phones), `public/favicon.svg` (dark
  monogram) as the tab icon. The lockups are inlined into the page so their `<text>` uses the page's Geist; loaded
  as an `<img>` they would fall back to Arial. The favicon cannot use web fonts, so it draws in the fallback font
  until the files are outlined (brand book p.19).
- **Colour:** olive `#A3C420` is the only accent (hover `#BFE335`): logo stop, primary button fill, link hover and
  underline, focus ring (2px, 2px offset), the italic phrase on dark, the eyebrow dot. Never body text, never a
  large fill, never text on bone. Today and the current step are ink, not olive.
- **Neutrals:** dark canvas ink-900 `#0A1530`, panels ink-800 `#0F2349`, selection ink-700 `#18305E`, secondary
  text fog-300 `#B0BACB`, strong lines fog-600 `#3E4A63`, ink text bone-100 `#FAF8F2`. Light canvas bone-100
  `#FAF8F2`, sunken bone-200 `#F5F1E8`, secondary text an ink tint `#4A5266` (no fog greys on bone: one neutral
  family per canvas, brand book p.12), ink-900 text. No pure white or black.
- **Type:** Geist 400 body (1.55), 500 headlines and labels, 600 buttons only, 700 the wordmark only; no bold body copy.
  Sizes from the brand scale only: 12, 14, 16, 18, 36, 48, 64 (the phone story title steps down to 30).
  Geist Mono for data, dates, table figures, badges and eyebrows (12px, uppercase, +18% tracking, olive dot). Instrument Serif
  italic for ONE phrase per screen: olive on dark, ink on light (`_phrase_` in a title in `story.json`).
- **Shapes:** 8px buttons and cards, 12px large surfaces, 4px inputs, pill badges. Hairlines, no shadows, no glass
  or blur. One primary button per screen, with the ↗ velocity arrow on primary only.
- **Motion:** easing `cubic-bezier(.2, .7, .1, 1)`; 120ms state change, 200ms component, 320ms page reveal with a
  12px upward fade. Press: 92% scale. No springs or bounces, no loops.
- **Voice:** plain, sharp, sentence case (caps only in eyebrows), numbers first in digits, "we" and "you", no emoji.
  Banned: empower, holistic, leverage, synergy, journey, partner (verb), unlock, transform, world-class,
  cutting-edge, next-generation.
- The hatch on "Assumed" labels stays: it carries meaning. It is the one exception to the brand book's "no repeating
  patterns" (p.15), pending Amit's OK.

## Color tokens

| Role                     | Dark (default) | Light     |
|--------------------------|----------------|-----------|
| Canvas                   | `#0A1530` ink-900 | `#FAF8F2` bone-100 |
| Panels                   | `#0F2349` ink-800 | `#FDFCF8` |
| Sunken areas             | `#0A1530`      | `#F5F1E8` bone-200 |
| Selected row or column   | `#18305E` ink-700 | `#EEE9DC` |
| Ink                      | `#FAF8F2`      | `#0A1530` |
| Content text             | `#DDE2EA`      | `#1E2944` |
| Secondary                | `#B0BACB` fog-300 | `#3E4A63` fog-600 |
| Hairline / strong line   | `#1B3264` / `#3E4A63` | `#E6E0D2` / `#CEC7B6` |

- The theme lives on our own attribute, `data-stc`, saved under `stc-theme-2`. Dark until the viewer flips it.
- Never borrow Tractor Supply's or Grid Dynamics' brand colors or logos.

## Labels: told apart by shape, sentence case

| Label      | Meaning                                  | Look                                   |
|------------|------------------------------------------|----------------------------------------|
| Working    | It actually runs in this app             | Solid ink fill                         |
| Simulated  | Sample data acting like the real thing   | Dashed outline                         |
| Assumed    | A reasonable guess that needs confirming | Hatch, solid outline, "?" opens what to confirm |
| source     | A public fact                            | Underlined blue link, opens the source |

## Layout

- Content up to 1440px (a wide product surface) with `clamp(20px, 4vw, 80px)` gutters. The brand row is 64px so the
  logo keeps its clear space (about 20px, its cap height) on all sides. Story column 380px, product screen takes the rest.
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
- Priorities: a 2x2 of his likely need against Grid's strength, with the overlap corner marked. Tap a dot for
  the evidence on both axes; the inputs used (and the ones not found) sit under it.
- Contacts: before any outreach, a simulated CRM check and the warm paths, with the no-scraping rule.
- Engagement: clicks, visits and replies score; opens do not. A booked meeting overrides to sales-ready.
  "Not now" holds routing until a dated nurture day; a new signal or a meeting lifts the hold.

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
