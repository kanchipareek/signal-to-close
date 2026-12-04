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
lede: A new CTDO sets priorities early. Arrive after that and you're pitching against a plan already made.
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
    label: Four touches to three seats in the buying group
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
  next: The whole journey on one page: eight steps, who acts at each, and what each side sees.
nrf: 2027-01-11
todayNote: Above this line: what the system would have done by now. Below: the plan, still ahead.
scaleNote: Drawn to scale. The bar under the axis is the 90-day window after the new CTDO starts. The window is still open today.


## Screen 1 · The whole journey

eyebrow: The whole journey
title: Eight steps, one account. Who acts at each.
body:
  - Steps run across, the people who act run down. Pick a step to see what the seller and the buyer each see. The buyer's lane stays empty for the first four steps: the work happens before the first message.
steps:
  -
    to: icp
    when: Before any signal
    does: Four filters narrow the market to specialty retailers with a large store workforce. Tractor Supply fits all four.
    who:
      - Marketing
      - Sales leadership
      - System
    seller: A short list of accounts worth watching.
    piece: Fit rules
  -
    to: signal
    when: 21 Oct
    does: A press release names a new CTDO. The system scores it, assigns an owner and starts a 90-day clock from 26 Oct.
    who:
      - System
      - Account executive
    seller: A task: map the buying group by 27 Oct.
    piece: Signal scoring
  -
    to: buying-group
    when: 27 Oct
    does: One public name, seven seats around it. Each seat gets a reason to care and something to see.
    who:
      - Account executive
      - Solution architect
    seller: Which seats to source first: the problem owner and the approver.
    piece: Account map
  -
    to: contacts
    when: 29 Oct
    does: Three records come in and each is checked. A duplicate is merged. Two clean contacts land in the CRM with a why-now.
    who:
      - System
      - Account executive
    seller: First touch due 3 Nov.
    piece: Verification and CRM
  -
    to: outreach
    when: 3 Nov to 3 Dec
    does: Four touches to three seats. The system drafts each with a stated reason, and a person edits it.
    who:
      - System
      - Account executive
    seller: The next touch and the clock.
    buyer: One short message at a time.
    piece: Sequencer
  -
    to: event
    when: 11 Jan
    does: An invite to NRF becomes a meeting on day 77 of 90.
    who:
      - Account executive
      - Solution architect
      - Buyer
    seller: Log the meeting and send the recap.
    buyer: A recap within two days.
    piece: Event follow-up
  -
    to: engagement
    when: Every reaction
    does: Each thing the buyer does moves the account's score and changes the seller's next task.
    who:
      - Buyer
      - System
      - Account executive
    seller: The next step for that reaction.
    buyer: A response that matches what they did.
    piece: Engagement scoring
  -
    to: close
    when: 21 Jan
    does: The deal moves to a pilot proposal. Or "not now" becomes nurture with a date to come back.
    who:
      - Account executive
      - Marketing
      - System
    seller: A proposal to write, or a date to return.
    buyer: A proposal, or one useful note a month.
    piece: Pipeline and nurture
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
  - System
  - Buyer
keyActs: Acts at this step
keyGets: Receives something, does nothing yet
open: Open this step
nextStep: Next step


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
    - Drafts quote Tractor Supply's own words next to a matching Grid Dynamics proof point.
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
    v: An AI assistant for store associates
  -
    k: Trigger
    v: A new technology leader in the last 90 days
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
    label: 1,000+ stores
    why: An associate assistant pays off at scale. Grid Dynamics' closest proof point runs across 2,200+ Mattress Firm stores.  [source: Grid Dynamics]
    check: 2,602 stores (2,395 Tractor Supply, 207 Petsense)
    checkSrc: tsco-10k
  -
    label: New technology leader, last 90 days
    why: New leaders tend to review priorities and vendors early.  [ASSUMED: 90-day window]
    check: Fahim Siddiqui named EVP, Chief Technology and Digital Officer on 21 Oct 2026
    checkSrc: tsco-pr
countsBadge: SIMULATED
countsNote: Counts are sample numbers. The checks against Tractor Supply are real facts, each with its source.
strip:
  happened: Four filters narrowed the market to one account that fits all of them.
  acted: Marketing and sales leadership agree the ICP. The system applies it.
  next: The trigger fires: a press release on 21 Oct.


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
  - Previously The Home Depot's EVP and CIO, April 2022 to May 2025
row:
  signal: New CTDO named
  proof: tsco-pr
  expires: 24 Jan 2027
  owner: Account executive, retail
  next: Map the buying group by Tue 27 Oct
factors:
  -
    label: How recent
    rule: Full marks on day one, falls to zero at 90 days.
  -
    label: How senior
    rule: C-level or EVP counts fully. A director counts half.
  -
    label: Fit to the service
    rule: Does the change touch store technology? Judged by a person.
  -
    label: Source quality
    rule: The company's own release counts fully. A job board counts less.
signals:
  -
    label: New CTDO named
    date: 2026-10-21
    source: Tractor Supply newsroom
    values:
    fitWhy: Technology and digital both sit with him, and store technology is part of that.
  -
    label: Job posting: Director, IT SAP Platforms
    date: 2025-12-23
    source: Tractor Supply careers (staging host)
    values:
    fitWhy: About an SAP S/4HANA move and "practical AI capabilities". Back-office, not store associates.
weightsAssumed: weights
breakIt:
  button: Break it: feed it an old signal
  undo: Remove the old signal
  alertTitle: Stale signal. Weight dropped.
  alert: This posting was shared around 23 Dec 2025, so it is about 10 months old, and the page sits on a staging address. The system flags it as stale, drops its weight, and does not let it trigger outreach. A person can still read it as background.
  fixer: Fixed by: the scoring rules. Checked by: the account executive.
strip:
  happened: A public press release became a scored signal with an owner and an expiry date.
  acted: The system scored it. The account executive was assigned.
  next: Seller sees a task: map the buying group by Tue 27 Oct. Buyer sees nothing yet.


## Screen 5 · 03 · Buying group

eyebrow: 03 · Buying group
title: One name is public. The rest are seats.
body:
  - A deal this size is never one person's decision.
  - Only the center seat has a real, public name. Every other seat is a job title, a guess about who would be in the room  [ASSUMED: Buying-group seats]. No invented names.
  - Tap a seat to see what that person cares about and what they would need to see.
terms:
  - buying-group
center:
  title: Fahim Siddiqui
  role: EVP, Chief Technology and Digital Officer
  involvement: Decides
  source: Tractor Supply newsroom
  cares: Where store technology sits in his first-year plan. We do not know yet. That is a question to ask, not a fact.
  needs: One page: the problem, a proof point at similar scale, and what a pilot would ask of his team.
seats:
  -
    title: VP, Store Operations
    involvement: Influences
    cares: How long associates take to find an answer, and whether advice is the same in every store.
    needs: A store-day walkthrough: a customer question, the associate's answer, what training changes.
  -
    title: VP, Store Technology
    involvement: Influences
    cares: The devices and systems associates already carry. One more app is a hard sell.
    needs: How it fits the store devices and systems in use today.
  -
    title: Director, Data and AI
    involvement: Influences
    cares: Where answers come from, how they stay current, what each answer costs.
    needs: The architecture, the data sources, and how answers get tested before stores see them.
  -
    title: Technical evaluator
    involvement: Influences
    cares: Integration work and who maintains it.
    needs: Integration points and a sandbox to try.
  -
    title: Security
    involvement: Can block
    cares: Customer and employee data, model access, audit trails.
    needs: Data-handling rules for an AI tool used in stores.
  -
    title: Procurement
    involvement: Can block
    cares: Vendor terms, pilot scope, references.
    needs: A short pilot statement of work and two references.
  -
    title: Finance
    involvement: Influences
    cares: What the pilot costs against what it saves, and phased spend.
    needs: A cost model with its assumptions written down.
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
  happened: Eight seats mapped around one public name. Each seat has a reason to care and a thing to see.
  acted: The account executive, with a solution architect for the technical seats.
  next: Seller sees: source contacts for the problem owner and the approver first.


## Screen 6 · 04 · Contacts

eyebrow: 04 · Contacts
title: Source, check, clean. Then it lands in the CRM.
body:
  - The CRM is only useful if what goes in is right. So every contact passes the same checks before it lands.
  - Run each step. What it changed shows right under the button, and the tab below opens on the record it touched.
terms:
  - crm
steps:
  -
    label: Pick who first
    text: The problem owner (VP, Store Operations) and the approver (the CTDO). Not all eight seats at once.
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
    title: VP, Store Operations
    seat: Influences · problem owner
    email: address masked
    status: valid
  -
    name: Name withheld
    title: Vice President Store Ops
    seat: Influences
    email: address masked
    status: risky
    duplicateOf: c2
log:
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
    detail: VP, Store Operations (problem owner), then the CTDO (approver)
    by: Account executive
  -
    t: 10:04
    action: Added
    detail: Fahim Siddiqui · EVP, CTDO · source linked
    by: Account executive
  -
    t: 10:05
    action: Added
    detail: VP, Store Operations · name withheld
    by: List import
  -
    t: 10:05
    action: Added
    detail: Vice President Store Ops · name withheld
    by: Second list import
  -
    t: 10:06
    action: Verified
    detail: 2 valid · 1 risky
    by: System
  -
    t: 10:06
    action: Merged duplicate
    detail: "Vice President Store Ops" into "VP, Store Operations" · kept the valid address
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
    k: First seats
    v: VP, Store Operations, then the CTDO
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
    title: "Head of Innovation"
    issue: no source link, title not found on any public page
  alertTitle: Blocked. Not added to the CRM.
  alert: Rule: no record lands without a proof link. This contact came from a bought list with no source, and the title does not match any public page. It goes to a review queue instead of the account.
  fixer: Fixed by: the account executive, or deleted after 7 days.
strip:
  happened: Three records in, one duplicate merged, two clean contacts landed with their why-now and proof link.
  acted: The system checked and merged. The account executive approved the merge.
  next: Seller sees: first touch due Tue 3 Nov. Buyer still sees nothing.


## Screen 7 · 05 · Outreach

eyebrow: 05 · Outreach
title: Four touches. Each one has a reason.
body:
  - This one waits until the new CTDO has started, opens with no pitch, and gives each seat something specific to them.
  - Personal means sourced: Tractor Supply's own words from its annual report, next to what Grid Dynamics built for Mattress Firm. Point at a reason to see the line it backs.
terms:
  - sequence
sender: Account executive, Grid Dynamics
touches:
  -
    date: 22 Oct
    day: -4
    channel: Task
    to: Account executive
    task: Read the release. Log the signal. No outreach before he starts on 26 Oct: a congratulations in week one gets lost.
  -
    date: Tue 3 Nov
    day: 8
    channel: InMail
    to: Fahim Siddiqui
    toRole: EVP, CTDO
    body: Hi Fahim - congrats on the Tractor Supply move. I work with specialty retailers on what store teams actually use day to day, and given your Home Depot run I'm curious how you're thinking about store tech in the first 90 days. No pitch, always useful to hear how a new CTO reads the room. Good luck with the first 100.
    why:
      -
        text: No pitch in the first touch to a new executive.
        match: No pitch
      -
        text: Named EVP, CTDO on 21 Oct, started 26 Oct
        source: Tractor Supply newsroom
        match: congrats on the Tractor Supply move
      -
        text: EVP and CIO at The Home Depot, 2022 to 2025
        source: Tractor Supply newsroom
        match: your Home Depot run
      -
        text: Specialty retailers: Grid Dynamics' retail growth is "driven by increased demand from specialty retailers"
        source: SEC EDGAR
        match: specialty retailers
  -
    date: Thu 5 Nov
    day: 10
    channel: Email
    to: VP, Store Operations
    toRole: name to be sourced
    subject: Seasoned advice, 2,602 stores
    body:
        Hey [first name],
        
        Tractor Supply's annual report credits its team members with giving customers 'friendly, responsive and seasoned advice' - keeping that consistent across 2,602 stores is the hard part.
        
        We build AI assistants that give store teams instant answers on products, promos and policies. Mattress Firm's 6,000+ Sleep Experts use one across 2,200+ stores.
        
        Could we talk about what that looks like for your associates?
    why:
      -
        text: "friendly, responsive and seasoned advice"
        source: SEC EDGAR
        match: 'friendly, responsive and seasoned advice'
      -
        text: 2,602 stores
        source: SEC EDGAR
        match: 2,602 stores
      -
        text: SleepExpert.AI, 6,000+ Sleep Experts, 2,200+ stores
        source: Grid Dynamics
        match: Mattress Firm's 6,000+ Sleep Experts use one across 2,200+ stores
      -
        text: "Products, promos and policies" is our framing, not their words or the case study's
        ASSUMED: Associate pain point
        match: instant answers on products, promos and policies
  -
    date: Thu 12 Nov
    day: 17
    channel: Email
    to: Director, Data and AI
    toRole: name to be sourced
    subject: Two things
    body:
        Hey [first name],
        
        2 things made me send this:
        
        1. You own data and AI while a new CTO sets his first-year plan - so every tool decision is probably getting re-looked right now?
        
        2. Usually that means proving value fast. We built SleepExpert.AI with Mattress Firm on Google Cloud's Vertex AI - live in 2,200+ stores, answers product, promo and SOP questions in seconds.
        
        Could we talk about what that could look like at Tractor Supply?
    why:
      -
        text: Built on Vertex AI and Gemini
        source: Grid Dynamics
        match: We built SleepExpert.AI with Mattress Firm on Google Cloud's Vertex AI
      -
        text: Technical seat gets the how, not the why
      -
        text: Live in 2,200+ stores
        source: Grid Dynamics
        match: live in 2,200+ stores
      -
        text: "Product, promo and SOP questions in seconds": the case study says fast, accurate answers, not these topics
        ASSUMED: What the assistant answers
        match: answers product, promo and SOP questions in seconds
      -
        text: That this seat owns data and AI is a guess from the title
        ASSUMED: Buying-group seats
        match: You own data and AI
  -
    date: Thu 19 Nov
    day: 24
    channel: Task
    to: Account executive
    task: Prep the NRF invite - one page: the problem, Mattress Firm proof, what a pilot asks of his team.
  -
    date: Thu 3 Dec
    day: 38
    channel: Email
    to: Fahim Siddiqui
    toRole: EVP, CTDO · address masked
    subject: 20 minutes at NRF?
    body:
        Hey Fahim,
        
        A month in, your first-year plan is taking shape.
        
        Mattress Firm gave 6,000+ store associates instant answers across 2,200+ stores - worth 20 minutes at NRF to walk through how, and whether it fits your plan? We'll be there Jan 11.
    why:
      -
        text: NRF 2027, 10–12 Jan, Javits Center
        source: National Retail Federation
        match: 20 minutes at NRF
      -
        text: Grid Dynamics at NRF 2027
        ASSUMED: Grid Dynamics at NRF 2027
        match: We'll be there Jan 11
      -
        text: What we built with Mattress Firm: SleepExpert.AI
        source: Grid Dynamics
        match: Mattress Firm gave 6,000+ store associates instant answers across 2,200+ stores
      -
        text: "Whether it fits your plan": a question, not a claim
        match: whether it fits your plan?
previewStamp: Preview, not sent
breakIt:
  button: Break it: bounce the 5 Nov email
  undo: Undo the bounce
  alertTitle: Bounces when sent. Sequence paused for this contact.
  alert: The address for VP, Store Operations was marked "risky" at the verify step, so the email would bounce. The system marks it invalid, pauses the remaining emails to this seat, and opens a task: re-verify, or reach the same seat on LinkedIn.
  fixer: Fixed by: the account executive, within 2 working days.
strip:
  happened: Four touches to three seats over a month, each with a stated reason.
  acted: The system drafted. The account executive edited each one.
  next: Buyer sees one short message at a time. Seller sees the next task and the clock.


## Screen 8 · 06 · Event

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
    who: Account executive
  -
    date: Wed 9 Dec
    label: Meeting booked
    who: CTDO's office
  -
    date: Mon 11 Jan
    label: Meeting at NRF
    who: AE + solution architect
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
        
        1. Where the assistant's answers come from.
        2. What a pilot in a few stores would need from your team.
        
        Could our architect walk your store technology and data leads through it on Thu 21 Jan?
        
        [Account executive]
    next: Workshop with the technical seats, Thu 21 Jan. Inside the window.
    crm: Opportunity created. Stage: Discovery.
  missed:
    label: He didn't
    subject: Sorry we missed you at NRF
    body:
        Fahim,
        
        Sorry we didn't get to meet in New York. Here's a 3-minute video of the assistant we built with Mattress Firm, and the one-page summary I'd have walked you through.
        
        If useful, 30 minutes by video on Tue 19 Jan?
        
        [Account executive]
    next: One follow-up, then the account goes to nurture with a date.
    crm: Stage stays: Engaged. Task: follow up Tue 19 Jan.
strip:
  happened: The invite turned into a meeting at NRF on day 77 of 90.
  acted: The account executive and a solution architect met the CTDO.
  next: Buyer gets a recap within two days. Seller logs the meeting and the next step.


## Screen 9 · 07 · Engagement

eyebrow: 07 · Engagement
title: You are the buyer. React.
body:
  - Every reaction changes the account's score, and every score change tells the seller what to do next. The rules are written in plain words so anyone can argue with them  [ASSUMED: Scoring rules].
  - Try them in any order.
terms:
startScore: 20
bands:
  -
    min: 0
    label: Cold
    action: Stay in the sequence
  -
    min: 40
    label: Warm
    action: Account executive follows up personally
  -
    min: 70
    label: Sales-ready
    action: Opportunity opened
reactions:
  -
    label: Opens the email
    delta: 5
    rule: An open counts a little. Some mail apps load emails automatically, so an open can happen with nobody reading.
    seller: No action. The sequence stays on schedule.
  -
    label: Replies "not now"
    delta: 15
    rule: Any reply counts more than an open, even a no.
    seller: Thank them, ask when to check back, stop the sequence, move the account to nurture with that date.
  -
    label: Books a meeting
    delta: 40
    rule: A booked meeting is the strongest sign. It opens an opportunity in the CRM.
    seller: Confirm, send a one-page agenda, bring the solution architect.
  -
    label: Goes silent for 14 days
    delta: -10
    rule: Silence lowers the score, so old interest doesn't look fresh.
    seller: One last short note, then try another channel or another seat.
strip:
  happened: Each reaction moved the score and changed the seller's next task.
  acted: The buyer acted. The system scored. The account executive followed the next step.
  next: The account closes into a deal, or goes to nurture and waits for the next signal.


## Screen 10 · 08 · Close or retarget

eyebrow: 08 · Close or retarget
title: Won, or not now. Both are handled.
body:
  - Most accounts don't close on the first pass. A good system treats "not now" as a date, not a dead end.
terms:
  - nurture
won:
  label: Won path
  deal: Tractor Supply · Store associate assistant, pilot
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
  next: Next step: pilot proposal to the CTDO and VP, Store Operations. Owner: account executive.
notnow:
  label: Not-now path
  steps:
    -
      label: "Not now, maybe after Q2"
      who: Buyer
    -
      label: Nurture: one useful note a month (NRF session recap, a store-ops piece)
      who: Marketing
    -
      label: Watch for new signals on the account
      who: System
    -
      label: New signal: a public update on the SAP S/4HANA move
      who: System
      ASSUMED: Future SAP update
    -
      label: Back to Signal. Clock restarts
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
    v: NRF invite, after the Mattress Firm email
strip:
  happened: The deal moved to pilot proposal, or the account went to nurture with a date to return.
  acted: The account executive owns the deal. Marketing owns nurture. The system watches for the next signal.
  next: What in this demo is real, what is sample data, and what to confirm with Tractor Supply.


## Screen 11 · The fine print, up front

eyebrow: The fine print, up front
title: What's real, simulated and assumed.
body:
  - Every element of this demo, sorted. Then what a real version would need to check with Tractor Supply before anyone acts on it.
working:
  - The route, the 90-day clock, deep links, arrow keys, presenter mode, the buyer view and the light and dark themes
  - ICP filter checks, run against Tractor Supply's sourced facts
  - Signal score math, the age slider and the stale-signal flag
  - The 90-day clock, read against today's date
  - Buying-group map: tap any seat
  - Contact checks: duplicate merge, the no-source block, the change log
  - Seller and buyer views of every draft, each line tied to its source
  - Engagement score rules and bands
  - Days from signal to first meeting
simulated:
  - Account counts at each ICP step
  - Contact records (names and addresses withheld)
  - Email verification results
  - The CRM record and its change log
  - Every email and LinkedIn draft. None was sent
  - Every date after 26 Oct except the NRF show dates
  - Opens, replies and engagement scores
  - The NRF meeting and the deal stages
confirmProspect:
  - Who owns store associate tools and training, and how decisions on them get made.
  - What associates use today to find product, promo and policy answers.
  - Where the new CTDO's first-year priorities sit, and whether associate tools are among them.
  - Who joins a vendor review: IT, store operations, security, procurement, finance.
  - Data and security rules for any AI tool used in stores.
  - Whether they'll be at NRF 2027, and who would attend.
  - Any existing partners for this kind of work.
confirmSeller:
  - Whether Grid Dynamics is at NRF 2027.
  - Whether Grid Dynamics has any existing relationship with Tractor Supply.
  - What CRM and tools Grid Dynamics' sellers use.
  - Whether a first pilot like this would land near the $250k average deal, or start smaller.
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


## Assumptions (what to confirm)

- **90-day window**: 90 days is a common rule of thumb for a new leader reviewing priorities and vendors, not a measured fact. Confirm how Tractor Supply's new CTDO is actually setting priorities.
- **Grid Dynamics at NRF 2027**: Grid Dynamics exhibited at NRF 2026. Nothing public yet for 2027. Confirm with Grid Dynamics.
- **NRF meeting**: The meeting on 11 Jan is part of the sample story. It has not happened.
- **Buying-group seats**: Titles only, based on who usually joins a decision like this. Confirm the real people and roles with Tractor Supply.
- **Scoring rules**: The weights and thresholds are example rules. A real team would tune them on its own won and lost deals.
- **$250k for this pilot**: $250k is the average deal in the starting profile. Whether a store associate pilot at Tractor Supply would land near it is a guess.
- **Associate pain point**: That associates struggle with changing products, promos and policies is our hypothesis. Confirm what associates use today.
- **Future SAP update**: A hypothetical future signal. Nothing has been announced.
- **No existing relationship**: No public relationship between Grid Dynamics and Tractor Supply was found. The story treats it as a cold account.
- **Kinds of tool, not products**: Which CRM, sequencer, enrichment and scoring tools Grid Dynamics' sellers use today.
- **What the assistant answers**: The Mattress Firm case study and Bain's write-up describe fast, accurate, conversational answers from a large knowledge base. Confirm with Grid Dynamics that it covers products, promos and store procedures, and how fast.


## Sources

- Tractor Supply Names Fahim Siddiqui Executive Vice President, Chief Technology and Digital Officer. Tractor Supply newsroom, 21 Oct 2026. https://corporate.tractorsupply.com/newsroom/news-releases/news-releases-details/2026/Tractor-Supply-Names-Fahim-Siddiqui-Executive-Vice-President-Chief-Technology-and-Digital-Officer/default.aspx
  Backs: The trigger: name, title, start date, reporting line, prior role.
- Tractor Supply Company, Form 10-K, fiscal 2025. SEC EDGAR, Period ending 27 Dec 2025. https://www.sec.gov/Archives/edgar/data/916365/000091636526000014/tsco-20251227.htm
  Backs: 2,602 stores in 49 states (2,395 Tractor Supply, 207 Petsense). "Motivated, well-trained team members" giving "friendly, responsive and seasoned advice".
- Grid Dynamics, Q3 2026 results (Exhibit 99.1). SEC EDGAR, Quarter ending 30 Sep 2026. https://www.sec.gov/Archives/edgar/data/1743725/000174372526000029/grid-20260930xex991.htm
  Backs: Revenue $114.3M. Retail 27.2% of revenue, up 13.3% year over year, "driven by increased demand from specialty retailers". Headcount 4,559.
- SleepExpert.AI: AI agent for retail sales, Mattress Firm case study. Grid Dynamics, Case study. https://www.griddynamics.com/blog/ai-agent-retail-sales-case-study
  Backs: AI agent on Google Cloud's Vertex AI and Gemini giving 6,000+ Sleep Experts instant answers across 2,200+ stores.
- Meet Grid Dynamics with NVIDIA and Dell at NRF 2026. Grid Dynamics events, January 2026. https://www.griddynamics.com/events/meet-grid-dynamics-with-nvidia-dell-at-nrf-2026
  Backs: Grid Dynamics exhibited at NRF 2026, booth #5921, Javits Center.
- NRF 2027: Retail's Big Show. National Retail Federation, 10–12 Jan 2027. https://nrfbigshow.nrf.com/
  Backs: Show dates and venue: Javits Center, New York.
- Director, IT SAP Platforms (job posting). Tractor Supply careers (staging host), Shared around 23 Dec 2025. https://tractorsupply484.sites.stg.paradox.ai/director-it-sap-platforms/job/45477
  Backs: The stale signal. Mentions SAP S/4HANA RISE and "practical AI capabilities". Shared around 23 Dec 2025; may be filled now.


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
