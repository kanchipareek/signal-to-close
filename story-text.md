# Signal to Close

Exported from src/story.json. Markup shown as [source: …], [ASSUMED: …], [SIMULATED].

## Meta

product: Signal to Close
subtitle: An account case file
disclaimer: Illustrative. Built from public information only. Not Grid Dynamics' real pipeline, and not Tractor Supply's real process.
seller: Grid Dynamics
account: Tractor Supply
accountChip: TSCO
clock:
  start: 2026-10-26
  end: 2027-01-24


## Screen 0 · Case file · Grid Dynamics × Tractor Supply

eyebrow: Case file · Grid Dynamics × Tractor Supply
title: Tractor Supply, from a press release on 21 Oct to a meeting at NRF on 11 Jan.
ASSUMED: NRF meeting
lede: A new CTDO sets priorities early. Arrive after that and you are pitching against a plan already made. We lead with digital commerce search, his remit by name.
cta: See how it got here
timeline:
  -
    date: 21 Oct 2026
    label: Tractor Supply names a new Chief Technology and Digital Officer
    source: Tractor Supply newsroom
  -
    date: 26 Oct 2026
    label: He starts. The 90-day window opens
    source: Tractor Supply newsroom
    ASSUMED: 90-day window
  -
    date: 3 Nov – 3 Dec
    label: 5 messages and 4 programs, to 4 seats in the buying group
  -
    date: 11 Jan 2027
    label: Meeting at NRF, Retail's Big Show, New York
    ASSUMED: Grid Dynamics at NRF 2027
  -
    date: 24 Jan 2027
    label: Window closes
    ASSUMED: 90-day window
howTo: Scroll, or use the left and right arrow keys. The route at the top shows where the account is and how much of the 90-day window is left. Every block is labeled: what runs for real, what is sample data, and what is a guess to check.
strip:
  happened: Nothing yet. This is the outcome, shown first.
  acted: No one. You are about to follow the account from the start.
  next: All eight steps on one page: eight steps, who acts at each, and what each side sees.
nrf: 2027-01-11
todayNote: Above this line: what the system would have done by now. Below: the plan, still ahead.
scaleNote: Drawn to scale. The bar under the axis is the 90-day window after the new CTDO starts. The window is still open today.


## Screen 1 · All eight steps

eyebrow: All eight steps
title: Eight steps, one account. Who acts at each.
body:
  - Steps run across, the people who act run down. Pick a step to see what the seller and the buyer each see. The buyer's lane stays empty for the first four steps: the work happens before the first message.
steps:
  -
    to: icp
    when: Before any signal
    does: Four filters narrow the market to specialty retailers whose digital business is growing. Tractor Supply fits all four. Accounts that already run what we would pitch are excluded.
    who:
      - Marketing
      - Sales leadership
      - Practice lead
      - System
    seller: A short list of accounts worth watching.
    piece: Fit rules
    raci:
      R: Marketing
      A: Sales leadership
      C: Practice lead
      I: Account executive
  -
    to: signal
    when: 21 Oct
    does: A press release names a new CTDO. The system scores it and starts a 90-day clock. Marketing works out his likely priorities on a 2x2.
    who:
      - System
      - Marketing
      - Practice lead
      - Account executive
    seller: A task: map the buying group by 27 Oct.
    piece: Signal scoring
    raci:
      R: System, Marketing (account intelligence)
      A: Account executive
      C: Practice lead
      I: Sales leadership
  -
    to: buying-group
    when: 27 Oct
    does: Five public names and three title-only seats. Each seat gets a reason to care and something to see.
    who:
      - Account executive
      - Solution architect
      - Marketing
    seller: Which seats to source first: the problem owner (VP, Digital commerce) and the approver.
    piece: Account map
    raci:
      R: Account executive
      A: Sales leadership
      C: Solution architect, Practice lead, Marketing (persona messaging)
      I: Executive sponsor
  -
    to: contacts
    when: 29 Oct
    does: Check the CRM and warm paths first. Then three records come in, a duplicate is merged, and two clean contacts land with a why-now.
    who:
      - System
      - Account executive
      - Partner manager
    seller: First touch due 3 Nov.
    piece: Verification and CRM
    raci:
      R: System
      A: Account executive
      C: Partner manager, Marketing
      I: Sales leadership
  -
    to: outreach
    when: 3 Nov to 3 Dec
    does: 5 messages and 4 programs. Each message comes from the right sender, with a stated reason. Marketing runs the ads, the landing page and the roundtable.
    who:
      - Account executive
      - Marketing
      - Practice lead
      - Executive sponsor
      - System
    seller: The next touch and the clock.
    buyer: One short message at a time.
    piece: Sequencer
    raci:
      R: Account executive (messages), Marketing (programs)
      A: Sales leadership
      C: Executive sponsor, Practice lead (peer senders)
      I: Partner manager
  -
    to: event
    when: 11 Jan
    does: The NRF invite from Grid's CTO becomes a meeting on day 77 of 90.
    who:
      - Marketing
      - Account executive
      - Solution architect
      - Practice lead
      - Buyer
    seller: Log the meeting and send the recap.
    buyer: A recap within two days.
    piece: Event follow-up
    raci:
      R: Marketing (NRF invitations), Account executive (meeting)
      A: Account executive
      C: Solution architect, Practice lead, Executive sponsor
      I: Partner manager
  -
    to: engagement
    when: Every reaction
    does: Clicks, visits and replies move the score. A booked meeting makes the account sales-ready on its own. The AE acts within 48 hours.
    who:
      - Buyer
      - System
      - Marketing
      - Account executive
    seller: The next step for that reaction.
    buyer: A response that matches what they did.
    piece: Engagement scoring
    raci:
      R: System
      A: Marketing (owns the scoring rules)
      C: Account executive, Sales leadership
      I: Practice lead
  -
    to: close
    when: 21 Jan
    does: The deal moves to a search pilot proposal. Or "not now" becomes nurture with a date, and the reason feeds back into targeting.
    who:
      - Account executive
      - Marketing
      - Executive sponsor
      - System
    seller: A proposal to write, or a date to return.
    buyer: A proposal, or one useful note a month.
    piece: Pipeline and nurture
    raci:
      R: Account executive (deal), Marketing (nurture)
      A: Sales leadership
      C: Executive sponsor, Partner manager, Solution architect
      I: Practice lead
nothing: Nothing yet
cols:
  step: Step
  does: What happens
  seller: Seller sees
  buyer: Buyer sees
note: The grey tag on each step is the kind of tool doing that job, not a named product  [ASSUMED: Kinds of tool, not products].
strip:
  happened: 
  acted: 
  next: Why it's worth doing: the same week, by hand and with a connected system.
layout: stack
lanes:
  - Marketing
  - Sales leadership
  - Account executive
  - Solution architect
  - Practice lead
  - Executive sponsor
  - Partner manager
  - System
  - Buyer
keyActs: Acts at this step
keyGets: Receives something, does nothing yet
open: Open this step
nextStep: Next step
raciTitle: Who is responsible at each step
raciKey:
    - R
    - Does the work
    - A
    - Answers for it
    - C
    - Consulted
    - I
    - Kept informed
raciNote: Executive sponsor, practice lead and partner manager are Grid roles, not named people  [ASSUMED: Grid roles].
terms:
  - raci


## Screen 2 · Why bother

eyebrow: Why bother
title: The same week, two ways.
body:
  - Deals average about $250,000 and are won through relationships, not clicks. The hard part is not writing emails. It is noticing the right moment and knowing who to talk to.
left:
  label: Done by hand
  lines:
    - An account executive reads retail news when there is time, and sees the 21 Oct release a week later.
    - Guesses who else to email from job titles.
    - Sends the same deck to everyone on the list.
    - Notices the new-leader window after it has closed.
right:
  label: With a connected system
  lines:
    - The press release becomes a scored signal the day it lands, with an owner and an expiry date.
    - The buying group is mapped seat by seat, with what each seat needs to see.
    - Drafts quote Tractor Supply's own words next to a matching Grid Dynamics search result.
    - A clock shows the days left. The NRF meeting lands inside the window.
note: No numbers on this screen on purpose. Nothing here is a measured result.
strip:
  happened: Two ways of working, side by side.
  acted: An account executive at Grid Dynamics (a role, not a real person).
  next: 
rowLabels:
  - Noticing
  - Who to talk to
  - What to say
  - Timing


## Screen 3 · 01 · ICP

storyDateLabel: Set before any signal
eyebrow: 01 · ICP
title: Who is worth chasing at all.
body:
  - **One segment, one service, one trigger.**
  - Add the filters one at a time. Each one has a reason you can check.
terms:
  - gtm
  - icp
profile:
  -
    k: Segment
    v: US specialty and rural-lifestyle retail
  -
    k: Service
    v: Digital commerce search and conversion. Second track: measuring and improving an in-store AI assistant the retailer already runs
  -
    k: Trigger
    v: A new technology or digital leader in the last 90 days
filters:
  -
    label: US retailers
    why: Retail is Grid Dynamics' second-biggest vertical: 27.2% of Q3 2026 revenue.  [source: SEC EDGAR]
    check: 2,602 stores in 49 states
    checkSrc: tsco-10k
  -
    label: Specialty and rural-lifestyle
    why: Grid Dynamics says its retail growth (up 13.3% year over year) is "driven by increased demand from specialty retailers".  [source: SEC EDGAR]
    check: Rural lifestyle retailer (Tractor Supply and Petsense)
    checkSrc: tsco-10k
  -
    label: Digital sales growing
    why: Search and conversion work pays back fastest where online sales already grow. Grid reports a 17.5% conversion lift from AI search for a specialty retailer  [source: Grid Dynamics].
    check: Digital grew high single digits in 2025, credited to "personalization and conversion"
    checkSrc: fool-q4
  -
    label: New technology leader, last 90 days
    why: New leaders tend to review priorities and vendors early.  [ASSUMED: 90-day window]
    check: Fahim Siddiqui named EVP, Chief Technology and Digital Officer on 21 Oct 2026. Digital commerce is in his remit
    checkSrc: mmr-fahim
countsBadge: SIMULATED
countsNote: Counts are sample numbers. The checks against Tractor Supply are real facts, each with its source.
strip:
  happened: Four filters narrowed the market to one account that fits all of them.
  acted: Marketing and sales leadership agree the ICP. The system applies it.
  next: The trigger fires: a press release on 21 Oct.
exclude:
  k: Not pitched
  v: A store associate assistant. Tractor Supply already runs Hey GURA, "fully deployed to all 2,200-plus locations"  [source: CIO.com].


## Screen 4 · 02 · Signal

eyebrow: 02 · Signal
title: 21 Oct. The signal fires.
body:
  - This one is a press release from Tractor Supply itself, so the source is as good as it gets.
  - The system scores it with four plain rules, sets an owner, and starts a clock. The new CTDO starts on 26 Oct. The window runs 90 days from then  [ASSUMED: 90-day window].
terms:
  - signal
headline: Tractor Supply Names Fahim Siddiqui Executive Vice President, Chief Technology and Digital Officer
publisher: Tractor Supply newsroom · 21 Oct 2026
facts:
  - EVP, Chief Technology and Digital Officer, effective 26 Oct 2026
  - Reports to CEO Hal Lawton. Sits on the Executive Committee
  - Previously The Home Depot's EVP and CIO, April 2022 to May 2025. Remit includes digital commerce
row:
  signal: New CTDO named
  proof: tsco-pr
  expires: 24 Jan 2027
  owner: Account executive, retail
  next: Work out his priorities, then map the buying group by Tue 27 Oct
factors:
  -
    label: How recent
    rule: Full marks on day one, falls to zero at 90 days.
  -
    label: How senior
    rule: C-level or EVP counts fully. A director counts half.
  -
    label: Fit to the service
    rule: Does the change touch digital commerce? Judged by a person.
  -
    label: Source quality
    rule: The company's own release counts fully. A job board counts less.
signals:
  -
    label: New CTDO named
    date: 2026-10-21
    source: Tractor Supply newsroom
    values:
    fitWhy: Digital commerce is named in his remit  [source: Mass Market Retailers]. Not full marks: his own priorities are not public yet.
  -
    label: Job posting: Director, IT SAP Platforms
    date: 2025-12-23
    source: Tractor Supply careers (staging host)
    values:
    fitWhy: An SAP S/4HANA move may be under way. Not a trigger for a commerce pitch, but a discovery question: does it touch the commerce stack?
weightsAssumed: weights
breakIt:
  button: Break it: feed it an old signal
  undo: Remove the old signal
  alertTitle: Stale signal. Weight dropped.
  alert: This posting was shared around 23 Dec 2025, so it is about 10 months old, and the page sits on a staging address. The system flags it as stale and does not let it trigger outreach. It stays as background: a migration may be under way, so it goes on the list of questions for the first meeting.
  fixer: Fixed by: the scoring rules. Checked by: the account executive.
strip:
  happened: A public press release became a scored signal with an owner and an expiry date.
  acted: The system scored it. The account executive was assigned.
  next: Seller sees a task: work out his priorities, then map the buying group by Tue 27 Oct. Buyer sees nothing yet.


## Screen 5 · 02 · Signal · His priorities

eyebrow: 02 · Signal · His priorities
title: What he likely needs, against what Grid does best. Pick the overlap.
body:
  - His priorities are not public, so we triangulate: what he owned at Home Depot and Staples, his one interview, his appointment scope, Tractor Supply's earnings call and the postings under his org.
  - Each item sits on two axes. The evidence is sourced. Where it sits is our judgement  [ASSUMED: Where each item sits on the 2x2]
terms:
axes:
  x: Grid strength
  y: Tractor Supply need
  pick: Lead here
  low: Low
  high: High
items:
  -
    label: Digital search and conversion
    track: Lead track
    needWhy: Digital growth credited to "personalization and conversion"  [source: The Motley Fool]. Digital commerce named in his remit  [source: Mass Market Retailers]. He ran e-commerce and digital at Staples  [source: IE University].
    strengthWhy: 3 public search cases: 17.5% conversion lift  [source: Grid Dynamics], 7% revenue lift  [source: Grid Dynamics], 86% fewer zero-result searches  [source: Grid Dynamics]. Grid's own figures.
  -
    label: Hey GURA answer quality and LLMOps
    track: Second track
    needWhy: Already in every store  [source: CIO.com], and they tie its use to sales  [source: Retail Brew]. The next question is answer quality. He has warned of AI's "risk of bias" and misinformation  [source: Thoughtworks].
    strengthWhy: Observability for a 6,000-associate assistant: 79.8% live answer rate, gaps turned into a content plan  [source: Grid Dynamics].
  -
    label: Final mile and delivery
    track: Not ours
    needWhy: "Two of our highest priority initiatives are direct sales and final mile"  [source: The Motley Fool].
    strengthWhy: No public Grid case on delivery networks found. Supports the search pitch instead: deliver-from-store orders start with search.
  -
    label: Direct sales tools
    track: Not ours
    needWhy: "Our direct sales app is a core growth engine for us" (Seth Estep)  [source: The Motley Fool].
    strengthWhy: No public Grid case on field sales apps found.
  -
    label: SAP S/4HANA migration
    track: Ask, don't pitch
    needWhy: A director posting mentions an S/4HANA move. The posting is about 10 months old  [source: Tractor Supply careers (staging host)].
    strengthWhy: Not Grid's lead retail practice. Ask whether it touches the commerce stack.
  -
    label: A new store associate assistant
    track: Dropped
    needWhy: Hey GURA is already in all 2,200-plus stores  [source: CIO.com].
    strengthWhy: Grid built one for Mattress Firm  [source: Grid Dynamics]. Strong, but they do not need it.
  -
    label: Store computer vision
    track: Dropped
    needWhy: Tractor Vision already flags queues and shoppers who need help  [source: CIO.com].
    strengthWhy: Not a lead Grid retail offer.
inputs:
  -
    k: What he owned at Home Depot
    v: Platforms for e-commerce, marketing, merchandising, supply chain and data analytics
    source: Mass Market Retailers
  -
    k: Scope in his appointment
    v: Infrastructure, business applications, cybersecurity and digital commerce
    source: Mass Market Retailers
  -
    k: Tractor Supply earnings call
    v: Q4 2025 call: personalization and conversion; final mile and direct sales as top priorities
    source: The Motley Fool
  -
    k: His time at Staples
    v: SVP and CIO, e-commerce and digital. Led the software teams behind the company's digital overhaul
    source: IE University
  -
    k: His interview
    v: One, from his Home Depot years: online and store on the same core services; AI is real but needs guardrails. None since the appointment
    source: Thoughtworks
  -
    k: Postings under his org
    v: One SAP platforms director posting, about 10 months old
    source: Tractor Supply careers (staging host)
verdict: Lead with digital search and conversion for the CTDO. Offer Hey GURA measurement to Glenn Allison's team as a second track. Pitch nothing in the bottom half.
strip:
  happened: Seven possible offers placed on a 2x2. One sits in the overlap.
  acted: Marketing builds the account intelligence. The retail practice lead checks the placement.
  next: Seller sees the offer to lead with, and who to map next.


## Screen 6 · 03 · Buying group

eyebrow: 03 · Buying group
title: Five names are public. The rest are seats.
body:
  - A deal this size is never one person's decision.
  - Five seats have real, public names, each with its source. The other three are job titles, a guess about who would be in the room  [ASSUMED: Buying-group seats]. No invented names.
  - Tap a seat to see what that person cares about and what they would need to see.
terms:
  - buying-group
center:
  title: Fahim Siddiqui
  role: EVP, Chief Technology and Digital Officer
  involvement: Decides
  source: Mass Market Retailers
  cares: Digital commerce is in his remit by name. His own first-year priorities are not public: the 2x2 is our read, to test with him.
  needs: One page: the search problem, a proof point at similar scale, and what a one-category pilot asks of his team.
seats:
  -
    title: Hal Lawton
    role: President and CEO
    source: CIO Dive
    involvement: Influences
    cares: Growth under the Life Out Here 2030 plan, and the CTDO he just hired.
    needs: To hear of it from Fahim, not from us. A note from Grid's CEO only after a first meeting.
  -
    title: Glenn Allison
    role: VP, Enterprise AI platforms. The real technical evaluator
    source: SiliconANGLE
    involvement: Influences
    cares: Hey GURA in every store, and proving it drives sales: his team tracks when a GURA question came before a sale.
    needs: Answer-rate and correctness monitoring that fits what his team runs. Grid's case with a 6,000-associate assistant.
  -
    title: John Ordus
    role: EVP, Chief Stores Officer. Owns the store side of the problem
    source: Tractor Supply
    involvement: Influences
    cares: Hey GURA runs in his stores, and final mile puts more online orders through them.
    needs: What a search pilot changes in stores, if anything: online orders picked and delivered from stores.
  -
    title: Seth Estep
    role: EVP, Chief Merchandising Officer
    source: The Motley Fool
    involvement: Influences
    cares: Private brands and curated assortments, and how they show up online.
    needs: Merchandiser controls: boosting and ranking rules, and an A/B test before anything goes live.
  -
    title: VP, Digital commerce
    involvement: Influences
    cares: Conversion and search on the site and the app. The problem owner for the lead track.
    needs: A scoped pilot on one category, measured on conversion and zero-result searches.
  -
    title: Security
    involvement: Can block
    cares: Customer data, model access, audit trails.
    needs: Data-handling rules for search and any AI in the pilot.
  -
    title: Procurement
    involvement: Can block
    cares: Vendor terms, pilot scope, references.
    needs: A short pilot statement of work and two references.
legend:
  -
    k: Decides
    v: Signs off
  -
    k: Influences
    v: Shapes the choice
  -
    k: Can block
    v: Can stop it late
strip:
  happened: Eight seats mapped: five public names, three titles. Each has a reason to care and a thing to see.
  acted: The account executive, with a solution architect for the technical seats and marketing for persona messaging.
  next: Seller sees: check the CRM and warm paths, then source the problem owner and the approver.


## Screen 7 · 04 · Contacts

eyebrow: 04 · Contacts
title: Source, check, clean. Then it lands in the CRM.
body:
  - First, look for what we already have: past contact in the CRM and anyone who could introduce us. Then every new contact passes the same checks before it lands.
  - Run each step. What it changed shows right under the button, and the tab below opens on the record it touched.
terms:
  - crm
steps:
  -
    label: Pick who first
    text: The problem owner (VP, Digital commerce) and the approver (the CTDO). Not all eight seats at once.
  -
    label: Find
    text: Name and role from public professional profiles. Sample records here, with names withheld.
  -
    label: Verify
    text: Check each email address can receive mail. Results: valid, risky or unknown.
  -
    label: De-duplicate
    text: Two lists returned the same seat with different title spellings. Merge them into one.
  -
    label: Land in the CRM
    text: With the why-now, the proof link, an owner and the signal's expiry date.
contacts:
  -
    name: Fahim Siddiqui
    title: EVP, Chief Technology and Digital Officer
    seat: Decides
    email: address masked
    status: valid
  -
    name: Name withheld
    title: VP, Digital Commerce
    seat: Influences · problem owner
    email: address masked
    status: valid
  -
    name: Name withheld
    title: Vice President Digital Commerce
    seat: Influences
    email: address masked
    status: risky
    duplicateOf: c2
log:
  -
    t: 09:58
    action: CRM checked
    detail: No past opportunity, contact or campaign touch
    by: System
  -
    t: 10:00
    action: Warm paths checked
    detail: None confirmed. Home Depot question sent to Grid
    by: Account executive
  -
    t: 10:02
    action: Account created
    detail: Tractor Supply
    by: System
  -
    t: 10:02
    action: Owner set
    detail: Account executive, retail
    by: Territory rule
  -
    t: 10:03
    action: First seats set
    detail: VP, Digital commerce (problem owner), then the CTDO (approver)
    by: Account executive
  -
    t: 10:04
    action: Added
    detail: Fahim Siddiqui · EVP, CTDO · source linked
    by: Account executive
  -
    t: 10:05
    action: Added
    detail: VP, Digital Commerce · name withheld
    by: List import
  -
    t: 10:05
    action: Added
    detail: Vice President Digital Commerce · name withheld
    by: Second list import
  -
    t: 10:06
    action: Verified
    detail: 2 valid · 1 risky
    by: System
  -
    t: 10:06
    action: Merged duplicate
    detail: "Vice President Digital Commerce" into "VP, Digital Commerce" · kept the valid address
    by: System, approved by AE
  -
    t: 10:07
    action: Field set
    detail: Why now: new CTDO named 21 Oct 2026
    by: System
  -
    t: 10:07
    action: Field set
    detail: Signal expires: 24 Jan 2027
    by: System
  -
    t: 10:07
    action: Field set
    detail: Next step: first touch on Tue 3 Nov
    by: Account executive
record:
  -
    k: Account
    v: Tractor Supply Company
  -
    k: Segment
    v: US specialty and rural-lifestyle retail
  -
    k: Owner
    v: Account executive, retail
  -
    k: Warm path
    v: None confirmed yet
  -
    k: First seats
    v: VP, Digital commerce, then the CTDO
  -
    k: Why now
    v: New CTDO named 21 Oct 2026
    source: Tractor Supply newsroom
  -
    k: Signal strength
    v: score
  -
    k: Signal expires
    v: 24 Jan 2027
    ASSUMED: 90-day window
  -
    k: Stage
    v: Researching
  -
    k: Next step
    v: First touch, Tue 3 Nov
breakIt:
  button: Break it: import a contact with no source
  undo: Remove the bad record
  badRecord:
    name: Name withheld
    title: "Head of Digital Innovation"
    issue: no source link, title not found on any public page
  alertTitle: Blocked. Not added to the CRM.
  alert: Rule: no record lands without a proof link. This contact came from a bought list with no source, and the title does not match any public page. It goes to a review queue instead of the account.
  fixer: Fixed by: the account executive, or deleted after 7 days.
strip:
  happened: CRM and warm paths checked first. Then three records in, one duplicate merged, two clean contacts landed.
  acted: The system checked and merged. The account executive approved. The partner manager checked partner-sourced leads.
  next: Seller sees: first touch due Tue 3 Nov. Buyer still sees nothing.
precheck:
  title: Before any outreach
  crmTitle: CRM check: do we already know them?
  crm:
    -
      k: Past opportunities
      v: None with Tractor Supply
    -
      k: Contacts already in the CRM
      v: None at Tractor Supply. No record for Fahim Siddiqui
    -
      k: Campaign touches
      v: No Tractor Supply badge scans from NRF 2026
    -
      k: Closed-lost reasons
      v: None for this account. Segment: 2 specialty retailers lost to "built in house". That reason added the ICP exclusion
    -
      k: Partner-sourced leads
      v: None logged by the cloud partner team
  warmTitle: Warm paths: who could introduce us?
  warm:
    -
      k: Is Home Depot a Grid client?
      v: The strongest path if yes. Not confirmed publicly
      ASSUMED: Home Depot as a Grid client
    -
      k: Grid people who worked with him
      v: At Home Depot or Staples. Checked by hand on LinkedIn
    -
      k: Sales Navigator TeamLink
      v: Shows who at Grid is connected to each seat. Needs a seat licence
    -
      k: Mutual connections
      v: People he knows who also know someone at Grid. Checked by hand on LinkedIn
    -
      k: His appointment post
      v: Who in Grid's network liked or commented on it
    -
      k: Former Home Depot colleagues at Tractor Supply
      v: People who know how he works
  rule: No scraping of connection lists: it breaks LinkedIn's terms. Every path is checked by hand.
  result: Result today: no warm path confirmed. So the first touches come from a peer at the right level, not a warm intro.


## Screen 8 · 05 · Outreach

eyebrow: 05 · Outreach
title: Five messages, four programs. Each one has a reason.
body:
  - Nothing goes out before the new CTDO starts. Each message comes from the warmest sender we have: with no warm path, a peer at the right level, then the AE. The AE or marketing drafts every one.
  - Programs run alongside: company-level ads, one landing page, an invite-only roundtable for the team below him, and an NRF panel invite. November falls before today, so all of it is simulated.
terms:
  - sequence
sender: Account executive, Grid Dynamics
touches:
  -
    date: 22 Oct
    day: -4
    channel: Task
    to: Account executive
    task: Read the release. Log the signal. Check the CRM and warm paths. No outreach before he starts on 26 Oct: a congratulations in week one gets lost.
  -
    date: Tue 3 Nov
    day: 8
    channel: LinkedIn
    to: Fahim Siddiqui
    toRole: EVP, CTDO
    draftedBy: Account executive
    body: Hi Fahim - congrats on the move. Going from Home Depot's platforms to owning digital commerce at Tractor Supply is a big shift. Curious what stands out in the first weeks. No pitch, promise.
    why:
      -
        text: No pitch in the first touch to a new executive.
        match: No pitch
      -
        text: Peer sender: no warm path confirmed, so the retail practice head writes to the CTDO.
        match: Hi Fahim
      -
        text: At Home Depot: "platforms supporting e-commerce, marketing, merchandising, supply chain and data analytics"
        source: Mass Market Retailers
        match: Home Depot's platforms
      -
        text: Remit includes "digital commerce"
        source: Mass Market Retailers
        match: owning digital commerce at Tractor Supply
  -
    date: Tue 3 Nov
    day: 8
    channel: Ads
    to: Tractor Supply, company level
    owner: Marketing
    audience: Everyone at Tractor Supply on LinkedIn. Company-level, because matched audiences have a minimum size
    subject: Sponsored post: 17.5% more conversions from AI search
    body:
        How an omnichannel specialty retailer lifted conversion 17.5% by rebuilding search around what shoppers mean, not just what they type.
        
        Read the case study ↗
    why:
      -
        text: Grid reports a 17.5% conversion lift
        source: Grid Dynamics
        match: lifted conversion 17.5%
      -
        text: Company-level targeting, not named people
        match: How an omnichannel specialty retailer
  -
    date: Thu 5 Nov
    day: 10
    channel: Email
    to: VP, Digital commerce
    toRole: name to be sourced
    draftedBy: Account executive
    subject: Personalization and conversion
    body:
        Hey [first name],
        
        On the Q4 call, digital's high single-digit growth was put down to "continued improvement in personalization and conversion".
        
        Grid reports a 17.5% conversion lift for a specialty retailer after rebuilding search around what shoppers mean. We put the details on one page for you.
        
        Worth 20 minutes on where search sits in your 2027 plan?
    why:
      -
        text: "continued improvement in personalization and conversion"
        source: The Motley Fool
        match: "continued improvement in personalization and conversion"
      -
        text: Digital grew high single digits in 2025
        source: The Motley Fool
        match: digital's high single-digit growth
      -
        text: Grid reports a 17.5% conversion lift
        source: Grid Dynamics
        match: Grid reports a 17.5% conversion lift for a specialty retailer
      -
        text: Links the landing page, so a visit can be scored
        match: We put the details on one page for you.
      -
        text: A question about their plan, not a claim that search is broken
        match: where search sits in your 2027 plan?
  -
    date: Thu 5 Nov
    day: 10
    channel: Page
    to: Tractor Supply readers
    owner: Marketing
    audience: Anyone who clicks from a message or an ad
    subject: Landing page: search and conversion, for Tractor Supply
    body:
        One page, one message: digital commerce search and conversion.
        
        1. What they said on the Q4 call about personalization and conversion.
        2. Three Grid search cases, with Grid's reported results.
        3. What a one-category pilot would ask of their team.
        
        Visits are scored. The page names no Tractor Supply person.
    why:
      -
        text: Their words, sourced
        source: The Motley Fool
        match: What they said on the Q4 call about personalization and conversion.
      -
        text: Three search cases
        source: Grid Dynamics
        match: Three Grid search cases, with Grid's reported results.
      -
        text: Visits count in engagement scoring
        match: Visits are scored.
  -
    date: Tue 10 Nov
    day: 15
    channel: Roundtable
    to: The team below the CTDO
    owner: Marketing, with the retail practice lead hosting
    audience: Digital commerce and merchandising leads at 6 to 8 specialty retailers
    subject: Invite: search and conversion in specialty retail, 45 minutes, Thu 19 Nov
    body:
        An invite-only roundtable, 8 seats, no slides.
        
        Three questions: where shoppers give up on search, how merchandisers keep control of ranking, and how you measure a lift you can trust.
        
        Hosted by Grid's retail practice lead.
    why:
      -
        text: Aimed at the committee below a CTDO who started on 26 Oct
        source: CIO Dive
        match: An invite-only roundtable, 8 seats, no slides.
      -
        text: Merchandiser control matters to the merchandising seat
        source: The Motley Fool
        match: how merchandisers keep control of ranking
  -
    date: Thu 12 Nov
    day: 17
    channel: Email
    to: Glenn Allison
    toRole: VP, Enterprise AI platforms · address masked
    draftedBy: Account executive, checked by the AI practice lead
    subject: Hey GURA, measured
    body:
        Hi Glenn,
        
        You told Retail Brew your team can see when a Hey GURA question came before a sale. That is further than most retailers get.
        
        We did the next layer for an assistant 6,000+ store associates use: answer rate, answer correctness, and the questions it cannot answer yet. Grid reports a 79.8% live answer rate, with the rest turned into a content plan.
        
        Would a short comparison help your team?
    why:
      -
        text: Tracks "when ... an employee used ... Hey GURA prior to making a sale"
        source: Retail Brew
        match: your team can see when a Hey GURA question came before a sale
      -
        text: An assistant used by 6,000+ store associates
        source: Grid Dynamics
        match: an assistant 6,000+ store associates use
      -
        text: Grid reports a 79.8% live answer rate
        source: Grid Dynamics
        match: Grid reports a 79.8% live answer rate
      -
        text: Second track: helps the team that runs it, never replaces it
        match: Would a short comparison help your team?
  -
    date: Tue 17 Nov
    day: 22
    channel: Email
    to: John Ordus
    toRole: EVP, Chief Stores Officer · address masked
    draftedBy: Account executive
    subject: Online orders, picked in store
    body:
        Hi John,
        
        On the Q4 call, final mile was described as lowering the cost to serve online orders, with hubs covering more than 50% of stores by year-end. More of digital's growth will run through your stores.
        
        Would someone from your team join a 30-minute call in December on where online search and store stock meet?
    why:
      -
        text: Final mile "lowers the cost to serve online orders"
        source: The Motley Fool
        match: lowering the cost to serve online orders
      -
        text: "covering more than 50% of our stores by year-end"
        source: The Motley Fool
        match: hubs covering more than 50% of stores by year-end
      -
        text: Sender: Grid's retail sales head writes to the Chief Stores Officer
        match: Hi John
      -
        text: Title from the leadership page, confirmed by search on 12 Dec 2026
        source: Tractor Supply
        match: your stores
  -
    date: Thu 19 Nov
    day: 24
    channel: Task
    to: Account executive
    task: Prep the NRF invite: one page with the search problem, three Grid search cases, and what a one-category pilot asks of his team. Ask Grid's CTO to send it.
  -
    date: Tue 24 Nov
    day: 29
    channel: Panel
    to: Glenn Allison
    owner: Marketing
    audience: One speaker invite
    subject: Speak at NRF 2027? A panel on measuring store AI
    body:
        Hi Glenn,
        
        We're putting together a short panel at NRF on how retailers measure the AI their store teams use. You have spoken about tying Hey GURA to sales. Would you join?
    why:
      -
        text: A panel invite instead of a co-authored paper: a light ask with no relationship
        match: Would you join?
      -
        text: Grid at NRF 2027, with a panel
        ASSUMED: A Grid panel at NRF 2027
        match: We're putting together a short panel at NRF
      -
        text: He spoke publicly about Hey GURA
        source: SiliconANGLE
        match: You have spoken about tying Hey GURA to sales
  -
    date: Thu 3 Dec
    day: 38
    channel: Email
    to: Fahim Siddiqui
    toRole: EVP, CTDO · address masked
    draftedBy: Account executive
    subject: 20 minutes at NRF?
    body:
        Hey Fahim,
        
        A month in, your first-year plan is taking shape.
        
        Grid reports a 7% revenue lift for Galeries Lafayette and a 17.5% conversion lift for a specialty retailer from AI search. Worth 20 minutes at NRF to walk through how, and whether it fits your plan? We'll be there Jan 11.
    why:
      -
        text: Grid reports a 7% revenue lift for Galeries Lafayette
        source: Grid Dynamics
        match: a 7% revenue lift for Galeries Lafayette
      -
        text: Grid reports a 17.5% conversion lift
        source: Grid Dynamics
        match: a 17.5% conversion lift for a specialty retailer
      -
        text: NRF 2027, 10–12 Jan, Javits Center
        source: National Retail Federation
        match: 20 minutes at NRF
      -
        text: Grid Dynamics at NRF 2027
        ASSUMED: Grid Dynamics at NRF 2027
        match: We'll be there Jan 11
      -
        text: "Whether it fits your plan": a question, not a claim
        match: whether it fits your plan?
previewStamp: Preview, not sent
breakIt:
  button: Break it: bounce the 5 Nov email
  undo: Undo the bounce
  alertTitle: Bounces when sent. Sequence paused for this contact.
  alert: The address for VP, Digital commerce was marked "risky" at the verify step, so the email would bounce. The system marks it invalid, pauses the remaining emails to this seat, and opens a task: re-verify, or reach the same seat on LinkedIn.
  fixer: Fixed by: the account executive, within 2 working days.
strip:
  happened: 5 messages and 4 programs over a month, each with a stated reason and the right sender.
  acted: The AE drafts every message. Marketing runs the programs. Grid's CTO, practice heads and sales head send to their peers.
  next: Buyer sees one short message at a time, plus an ad and a page. Seller sees the next task and the clock.
senders:
  title: Who sends what
  rows:
      - CEO, Hal Lawton
      - Grid CEO
      - EVP, CTDO, Fahim Siddiqui
      - Grid CTO or retail practice head
      - EVP, Chief Stores Officer, John Ordus
      - Grid retail sales head
      - Other seats
      - Account executive
  rule: A warm connection, if one is confirmed, sends first and overrides this table.
  cols:
    - Recipient
    - Sender with no warm path


## Screen 9 · 06 · Event

eyebrow: 06 · Event
title: NRF, 11 Jan. Inside the window.
body:
  - NRF's Retail's Big Show runs 10 to 12 January 2027 at the Javits Center in New York  [source: National Retail Federation]. Grid Dynamics exhibited in 2026  [source: Grid Dynamics events]. Whether it will be there in 2027 is not confirmed  [ASSUMED: Grid Dynamics at NRF 2027].
  - Two paths: the buyer comes, or doesn't.
terms:
steps:
  -
    date: Thu 3 Dec
    label: Invite out
    who: Grid's CTO, drafted by the AE
  -
    date: Wed 9 Dec
    label: Meeting booked
    who: CTDO's office
  -
    date: Mon 11 Jan
    label: Meeting at NRF
    who: AE, solution architect, retail practice lead
  -
    date: Wed 13 Jan
    label: Recap drafted
    who: Account executive
branches:
  attended:
    label: He came
    subject: Notes from Monday, and a next step
    body:
        Fahim,
        
        Thanks for the time at NRF. Two things you asked about:
        
        1. How the 17.5% conversion lift was measured.
        2. What a search pilot on one category would need from your team.
        
        Could our architect walk your digital commerce and data leads through it on Thu 21 Jan?
        
        [Account executive]
    next: Workshop with the digital commerce and technical seats, Thu 21 Jan. Inside the window.
    crm: Opportunity accepted by the AE. Stage: Discovery.
  missed:
    label: He didn't
    subject: Sorry we missed you at NRF
    body:
        Fahim,
        
        Sorry we didn't get to meet in New York. Here's a 3-minute video of the search work and the one-page summary I'd have walked you through.
        
        If useful, 30 minutes by video on Tue 19 Jan?
        
        [Account executive]
    next: One follow-up, then the account goes to nurture with a date.
    crm: Stage stays: Engaged. Task: follow up Tue 19 Jan.
strip:
  happened: The invite turned into a meeting at NRF on day 77 of 90.
  acted: Marketing ran the NRF invitations. The AE, a solution architect and the retail practice lead met the CTDO.
  next: Buyer gets a recap within two days. Seller logs the meeting and the next step.


## Screen 10 · 07 · Engagement

eyebrow: 07 · Engagement
title: You are the buyer. React.
body:
  - Clicks, visits and replies move the score. Opens do not count: Apple Mail loads every email, so an open can happen with nobody reading. A booked meeting makes the account sales-ready on its own.
  - Marketing owns these rules and anyone can argue with them  [ASSUMED: Scoring rules]. Try them in any order.
terms:
  - sla
startScore: 20
bands:
  -
    min: 0
    label: Lead
    action: Stay in the sequence
  -
    min: 40
    label: Engaged
    action: Account executive follows up personally
  -
    min: 70
    label: Sales-ready
    action: AE acts within 48 hours
reactions:
  -
    label: Clicks the case study link
    delta: 10
    rule: A click is a choice. It counts; an open does not.
    seller: No call yet. The next touch shares the second case study.
  -
    label: Visits the landing page
    delta: 15
    rule: A visit to the page made for them counts more than a click.
    seller: Note which section they read. Use it in the next message.
  -
    label: Replies with a question
    delta: 20
    rule: A real reply is strong interest.
    seller: Answer within one working day, personally.
  -
    label: Replies "not now, after Q2"
    delta: 15
    rule: Any reply is real engagement, even a no. But the answer wins: the account is held until the date they gave, or 60 days.
    seller: Thank them, stop the sequence, set the nurture date. No AE outreach before it, whatever the score.
  -
    label: Books a meeting
    delta: 50
    rule: The outcome the sequence aims for. Sales-ready on its own, whatever the score. Lifts any hold.
    seller: Confirm, send a one-page agenda, bring the solution architect.
  -
    label: New signal: a digital initiative is announced
    delta: 10
    rule: A new public signal lifts a hold: there is a fresh reason to talk.
    seller: Reopen with the new reason, quoting the announcement.
  -
    label: Goes silent for 14 days
    delta: -10
    rule: Silence lowers the score, so old interest doesn't look fresh.
    seller: One last short note, then try another channel or another seat.
strip:
  happened: Each reaction moved the score and changed the seller's next task.
  acted: The buyer acted. The system scored. Marketing owns the rules. The AE acts within 48 hours.
  next: The account closes into a deal, or goes to nurture with a date and a reason.
startNote: Starts at 20: a target account with a live signal and a verified contact.
notScored: Not scored: email opens.
holdLabel: On hold
holdAction: Held until {date}. The score keeps counting, but cannot route to the AE before then.
overrideLabel: Booked meeting: sales-ready whatever the score
sla:
  k: Handoff deadline
  v: The AE accepts or returns the account within 48 hours of it turning sales-ready. A miss alerts the sales manager.
stagesTitle: Stages, the handoff, and targets
stages:
  -
    when: A target account with a live signal and a verified contact
    next: A click, visit or reply takes the score to 40
    owner: Marketing
  -
    when: Score 40 to 69
    next: Score reaches 70, or a meeting is booked
    owner: Marketing, then the AE
  -
    when: Score 70+, or a booked meeting, and no hold
    next: The AE accepts it within 48 hours
    owner: Account executive
  -
    when: The AE confirms a need, a sponsor and a next meeting date
    next: A pilot proposal goes out
    owner: AE and practice lead
  -
    when: A written pilot scope and price
    next: Signed
    owner: Account executive
stagesCols:
  - Stage
  - Counts when
  - Moves on when
  - Owner
  - Target to next
  - Of 100 accounts
funnelNote: At these targets, about 1 signed pilot per {per} target accounts.


## Screen 11 · 08 · Close or retarget

eyebrow: 08 · Close or retarget
title: Won, or not now. Both are handled.
body:
  - Most accounts don't close on the first pass. A good system treats "not now" as a date, not a dead end.
terms:
  - nurture
won:
  label: Won path
  deal: Tractor Supply · Search and conversion pilot, one category
  value: $250,000
  ASSUMED: $250k for this pilot
  stages:
    -
      label: Discovery
      date: 11 Jan
    -
      label: Solution workshop
      date: 21 Jan
    -
      label: Pilot proposal
      date: Next
    -
      label: Security review
    -
      label: Procurement
    -
      label: Signed
  next: Next step: pilot proposal to the CTDO and the VP, Digital commerce. Owner: account executive.
notnow:
  label: Not-now path
  steps:
    -
      label: "Not now, maybe after Q2"
      who: Buyer
    -
      label: Reason logged: timing. Held until the date they gave
      who: Account executive
    -
      label: Nurture: one useful note a month (the NRF session recap, a search case study)
      who: Marketing
    -
      label: Watch for new signals on the account
      who: System
    -
      label: New signal: a public update on the SAP S/4HANA move
      who: System
      ASSUMED: Future SAP update
    -
      label: Back to Signal. Hold lifted, clock restarts
      who: Account executive
measures:
  -
    k: Signal to first meeting
  -
    k: Meeting inside the window
    date: 2027-01-11
  -
    k: Stage reached
    v: Pilot proposal
  -
    k: Touch that worked
    v: NRF invite from Grid's CTO, after the search case-study email
strip:
  happened: The deal moved to pilot proposal, or the account went to nurture with a date to return.
  acted: The account executive owns the deal. Marketing owns nurture and the monthly review of loss reasons. The system watches for the next signal.
  next: What in this demo is real, what is sample data, and what to confirm with Tractor Supply.
feedback:
  title: Reasons feed back into targeting
  note: Every closed-lost or "not now" reason is logged with a fixed list. Marketing reviews them each month and changes the ICP or the weights.
  cols:
    - Reason given
    - What changes
    - Where it lands
  rows:
    -
      reason: Already built in house
      change: ICP: exclude accounts that already run what we would pitch. Tractor Supply runs Hey GURA, so no assistant pitch.
      where: ICP filter
    -
      reason: Not now: timing
      change: Hold until their date. Then the account returns warm, with a known objection.
      where: Hold rule
    -
      reason: Wrong person
      change: Buying group: source that seat first next time.
      where: Seat order
    -
      reason: No budget this year
      change: Signal: add their budget cycle as a factor, so the clock starts nearer planning time.
      where: Signal weights
    -
      reason: Chose another vendor
      change: Log the vendor. Watch for the contract end as a future signal.
      where: New signal


## Screen 12 · The fine print, up front

eyebrow: The fine print, up front
title: What's real, simulated and assumed.
body:
  - Every element of this demo, sorted. Then what a real version would need to check with Tractor Supply before anyone acts on it.
working:
  - The route, the 90-day clock, deep links, arrow keys, presenter mode, the buyer view and the light and dark themes
  - ICP filter checks, run against Tractor Supply's sourced facts
  - Signal score math, the age slider and the stale-signal flag
  - The priorities 2x2: tap any item for its evidence
  - Buying-group map: tap any seat
  - Contact checks: duplicate merge, the no-source block, the change log
  - Seller and buyer views of every message and program, each line tied to its source
  - Engagement rules: the booked-meeting override, the not-now hold, the 48-hour handoff
  - Funnel math from the conversion targets
  - Days from signal to first meeting
simulated:
  - Account counts at each ICP step
  - CRM check and warm-path results
  - Contact records (names and addresses withheld)
  - Email verification results
  - The CRM record and its change log
  - Every message, ad, page and invite. None was sent or run
  - Every date after 26 Oct except the NRF show dates
  - Clicks, visits, replies and engagement scores
  - The NRF meeting, the deal stages and the loss reasons
confirmProspect:
  - Who owns digital commerce under the CTDO, and how search decisions get made.
  - Where the CTDO's first-year priorities sit, and whether search and conversion are among them.
  - How Glenn Allison's team measures Hey GURA answers today.
  - Whether the SAP S/4HANA move is under way, and whether it touches the commerce stack.
  - Who joins a vendor review: digital, merchandising, IT, security, procurement, finance.
  - Whether they'll be at NRF 2027, and who would attend.
  - Any existing search or commerce partners.
confirmSeller:
  - Whether Home Depot is a Grid client, and who at Grid worked with the CTDO.
  - Whether Grid's search case studies can be named in a pitch.
  - Whether Grid Dynamics is at NRF 2027, with a panel slot.
  - Who fills the executive sponsor, practice lead and partner manager roles.
  - What CRM and tools Grid Dynamics' sellers use, and Sales Navigator access.
  - Whether a first search pilot would land near the $250k average deal, or start smaller.
strip:
  happened: You followed one account from the first signal to a deal, or a date to come back.
  acted: System, account executive, solution architect, marketing, and you as the buyer.
  next: Confirm the open questions, then build the real version on real data.
layout: stack


## Glossary

- **GTM**: Go-to-market. How a company finds, wins and keeps customers.
- **ICP**: Ideal customer profile. The kind of company most worth selling to, written down so everyone uses the same list.
- **Signal**: A public event that suggests an account may be ready to talk: a new leader, a funding round, a job posting.
- **Buying group**: Everyone at the customer who decides, influences or can block a purchase.
- **CRM**: Customer relationship management system. The shared record of accounts, contacts, conversations and deals.
- **Sequence**: A planned series of emails, messages and calls to one person, spread over days or weeks.
- **Nurture**: Staying useful to an account that isn't ready to buy, until it is.
- **RACI**: Who is Responsible (does it), Accountable (answers for it), Consulted and Informed at each step.
- **SLA**: Service-level agreement. Here: the AE acts within 48 hours of an account turning sales-ready.


## Assumptions (what to confirm)

- **90-day window**: 90 days is a common rule of thumb for a new leader reviewing priorities and vendors, not a measured fact. Confirm how Tractor Supply's new CTDO is actually setting priorities.
- **Grid Dynamics at NRF 2027**: Grid Dynamics exhibited at NRF 2026. Nothing public yet for 2027. Confirm with Grid Dynamics.
- **NRF meeting**: The meeting on 11 Jan is part of the sample story. It has not happened.
- **Buying-group seats**: Titles only, based on who usually joins a decision like this. Confirm the real people and roles with Tractor Supply.
- **Scoring rules**: The weights, the 70 line and the hold rule are example rules. Marketing owns them and tunes them each quarter on Grid's own won and lost deals.
- **$250k for this pilot**: $250k is the average deal in the starting profile. Whether a one-category search pilot lands near it is a guess.
- **Future SAP update**: A hypothetical future signal. Nothing has been announced.
- **No existing relationship**: No public relationship between Grid Dynamics and Tractor Supply was found. The story treats it as a cold account.
- **Kinds of tool, not products**: Which CRM, sequencer, enrichment and scoring tools Grid Dynamics' sellers use today.
- **Where each item sits on the 2x2**: The evidence behind each item is sourced. Where it sits is our judgement. Test it with the CTDO's team in the first meeting.
- **Conversion targets**: Starting targets for a cold enterprise account, not Grid's numbers. Replace them with Grid's own stage-to-stage rates once two quarters of data exist.
- **Home Depot as a Grid client**: Not confirmed publicly. If Home Depot is a Grid client, people who worked with the CTDO there are the strongest path in. Grid must confirm.
- **A Grid panel at NRF 2027**: Depends on Grid being at NRF 2027 with a speaking slot. Confirm both with Grid.
- **Grid roles**: Executive sponsor, practice lead and partner manager are roles, not named people. Grid names them.


## Sources

- Tractor Supply Names Fahim Siddiqui Executive Vice President, Chief Technology and Digital Officer. Tractor Supply newsroom, 21 Oct 2026. https://corporate.tractorsupply.com/newsroom/news-releases/news-releases-details/2026/Tractor-Supply-Names-Fahim-Siddiqui-Executive-Vice-President-Chief-Technology-and-Digital-Officer/default.aspx
  Backs: The trigger: name, title, start date, reporting line, prior role.
- Tractor Supply Company, Form 10-K, fiscal 2025. SEC EDGAR, Period ending 27 Dec 2025. https://www.sec.gov/Archives/edgar/data/916365/000091636526000014/tsco-20251227.htm
  Backs: 2,602 stores in 49 states (2,395 Tractor Supply, 207 Petsense). "Motivated, well-trained team members" giving "friendly, responsive and seasoned advice".
- Grid Dynamics, Q3 2026 results (Exhibit 99.1). SEC EDGAR, Quarter ending 30 Sep 2026. https://www.sec.gov/Archives/edgar/data/1743725/000174372526000029/grid-20260930xex991.htm
  Backs: Revenue $114.3M. Retail 27.2% of revenue, up 13.3% year over year, "driven by increased demand from specialty retailers". Headcount 4,559.
- SleepExpert.AI: AI agent for retail sales, Mattress Firm case study. Grid Dynamics, Case study. https://www.griddynamics.com/blog/ai-agent-retail-sales-case-study
  Backs: An associate assistant Grid built for Mattress Firm: 6,000+ Sleep Experts, 2,200+ stores. Proof Grid can build one, which Tractor Supply does not need.
- Meet Grid Dynamics with NVIDIA and Dell at NRF 2026. Grid Dynamics events, January 2026. https://www.griddynamics.com/events/meet-grid-dynamics-with-nvidia-dell-at-nrf-2026
  Backs: Grid Dynamics exhibited at NRF 2026, booth #5921, Javits Center.
- NRF 2027: Retail's Big Show. National Retail Federation, 10–12 Jan 2027. https://nrfbigshow.nrf.com/
  Backs: Show dates and venue: Javits Center, New York.
- Director, IT SAP Platforms (job posting). Tractor Supply careers (staging host), Shared around 23 Dec 2025. https://tractorsupply484.sites.stg.paradox.ai/director-it-sap-platforms/job/45477
  Backs: The stale signal. Mentions SAP S/4HANA RISE and "practical AI capabilities". Shared around 23 Dec 2025; may be filled now.
- Tractor Supply enlists AI to deliver "legendary" customer service. CIO.com, 12 Apr 2024. https://www.cio.com/article/2088569/tractor-supply-enlists-ai-to-deliver-legendary-customer-service.html
  Backs: Hey GURA: generative AI with headsets, "fully deployed to all 2,200-plus locations". Tractor Vision cameras flag queues and shoppers who need help. Both won a 2024 CIO 100 Award.
- How Tractor Supply measures the success of its AI investments. Retail Brew, 9 Apr 2026. https://www.retailbrew.com/stories/2026/04/09/how-tractor-supply-measures-the-success-of-its-ai-investments
  Backs: Glenn Allison, VP of AI platforms: the team tracks "when ... an employee used its generative AI application Hey GURA prior to making a sale".
- From feed to farm tools, 'Hey GURA' AI answers the call for Tractor Supply employees. SiliconANGLE, 19 Jun 2025. https://siliconangle.com/2025/06/19/ai-customer-service-tractor-supply-nextconf/
  Backs: Glenn Allison, "vice president of enterprise AI platforms": "Every team member has access to 'Hey GURA'".
- Fahim Siddiqui joins Tractor Supply as chief technology and digital officer. Mass Market Retailers, 21 Oct 2026. https://massmarketretailers.com/fahim-siddiqui-joins-tractor-supply-as-chief-technology-and-digital-officer/
  Backs: Scope: "technology infrastructure, business applications, cybersecurity and digital commerce". At Home Depot: "platforms supporting e-commerce, marketing, merchandising, supply chain and data analytics". Earlier: Staples, Vidyo, Intralinks.
- Tractor Supply taps former Home Depot exec as chief technology, digital officer. CIO Dive, 23 Oct 2026. https://www.ciodive.com/news/tractor-supply-hires-home-depot-vet-chief-digital-technology-officer/833820/
  Backs: "He starts Monday and will report to President and CEO Hal Lawton." Kyle Langley, vice president of final mile.
- Tractor Supply (TSCO) Q4 2025 earnings call transcript. The Motley Fool, 29 Jan 2026. https://www.fool.com/earnings/call-transcripts/2026/01/29/tractor-supply-tsco-q4-2025-earnings-transcript
  Backs: Digital grew high single digits in 2025, reflecting "continued improvement in personalization and conversion". "Two of our highest priority initiatives are direct sales and final mile." Seth Estep, EVP, Chief Merchandising Officer.
- The AI search and shopping assistant behind a 17% conversion lift. Grid Dynamics, 3 Feb 2026. https://www.griddynamics.com/blog/ai-retail-search-assistant
  Backs: Grid reports, for an omnichannel sleep retailer: "a 17.5% conversion lift, 2% increase in average order value".
- Galeries Lafayette success story: 7% revenue lift with AI search and merchandising. Grid Dynamics, 15 May 2026. https://www.griddynamics.com/blog/luxury-retailer-ai-search-merchandising-case-study
  Backs: Grid reports "7% revenue growth and 2X faster merchandising" for Galeries Lafayette (335 stores).
- A recipe for deep search understanding and catalog enrichment. Grid Dynamics, 7 Apr 2026. https://www.griddynamics.com/blog/search-catalog-enrichment-case-study
  Backs: Grid reports, for a foodservice distributor: "+86% reduction in zero-result searches, +11% increase in add-to-cart rate".
- AI agent observability catches mistakes before they hit the sales floor. Grid Dynamics, 20 Aug 2026. https://www.griddynamics.com/blog/ai-agent-observability-case-study
  Backs: An assistant used by 6,000+ store associates. Grid reports "93.9% evaluator accuracy" and a "79.8% live answer rate", with the other 20.2% feeding a content roadmap.
- John Ordus, leadership page. Tractor Supply, Checked by search, 12 Dec 2026. https://corporate.tractorsupply.com/company-overview/leadership/john-ordus/default.aspx
  Backs: EVP, Chief Stores Officer since February 2020, per search results for this page and the FY2025 10-K. The page itself blocks automated reads.
- Fahim Siddiqui, alumni story. IE University, Not dated (written while he was Home Depot's CIO). https://www.ie.edu/alumni/we-are-alumni/alumni-stories/fahim-siddiqui/
  Backs: Before Home Depot he was "senior vice president and CIO – e-commerce & digital at Staples", leading the software teams behind its digital overhaul.
- A conversation with Fahim Siddiqui, EVP and CIO at Home Depot. Thoughtworks, Not dated (from his Home Depot years). https://www.thoughtworks.com/en-ca/about-us/events/webinars/dto-transformed-series/a-conversation-with-fahim-siddiqui-evp-cio-home-depot
  Backs: His one public interview found. Online and store run on "the same common microservices"; half of online orders are bought, shipped or delivered from a store. On AI: "very real", with "a risk of bias, a risk of creating misinformation".


## UI labels

legendTitle: How to read the labels
legend:
  -
    badge: WORKING
    text: It runs for real in this app.
  -
    badge: SIMULATED
    text: Sample data acting like the real thing.
  -
    badge: ASSUMED
    text: A reasonable guess. Tap ? to see what to confirm.
  -
    badge: SOURCE
    text: A public fact. Opens the page it came from.
sourcesTitle: Sources
sourcesNote: Every real fact in this demo comes from one of these public pages.
stripLabels:
  happened: What just happened
  acted: Who acts
  next: What the buyer or seller sees next
prev: Back
next: Next
keys: ← → to move
nextSeat: Next seat
nextTouch: Next touch
otherPath: See the other path
backToStart: Back to the start
present: Present
presenting: Presenting
presentKeys:
    - →
    - next action
    - ←
    - back
    - Esc
    - exit
exit: Exit
