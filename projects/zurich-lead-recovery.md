# Zurich Lead Recovery Brief

## Snapshot
LokalDigital is not dead — the raw material is actually pretty solid. Marco already has a usable lead list, 9 local mockups, contact research, an outreach playbook, and an archived first-wave Zurich project. The weak point is not creation; it’s verification + follow-through.

## What assets exist

### 1) Active LokalDigital pipeline
- File: `/home/marco/.openclaw/workspace/projects/lokaldigital/pipeline.md`
- 9 current "verified" no-website leads + 1 discarded lead
- Includes priority scores, contact method, mockup URL, and outreach tiers

### 2) Lead export with cleaner source-of-truth feel
- File: `/home/marco/.openclaw/workspace/projects/lokaldigital/leads_export.csv`
- Best compact summary of the current batch
- Confirms 9 no-website leads, 2 discarded leads
- Includes contact method and notes per business

### 3) Mockups already built locally
Folder: `/home/marco/.openclaw/workspace/projects/lokaldigital/mockups/`
- `amiamo-caffe/`
- `asia-garden/`
- `bar-nocciolina/`
- `coiffeure-bavel/`
- `coiffure-sonja-beauty/`
- `coma-cafe/`
- `essencehair/`
- `kiosk-roeschibach/`
- `ruetex/`
- `schmidolibanesisch/`

These are real HTML mockups, not just notes.

### 4) Contact research
- `/home/marco/.openclaw/workspace/projects/lokaldigital/contact_research_2026-03-13.md`
- `/home/marco/.openclaw/workspace/projects/lokaldigital/contact_emails_2026-03-13.md`

Useful, but inconsistent with newer files.

### 5) Archived first Zurich outreach pack
- `/home/marco/.openclaw/workspace/projects/lokaldigital/archive/zurich-outreach-2026-03-12/`
- Contains older business-specific folders, business notes, contact data, README, master data
- Strong evidence of prior work on:
  - JF Wellness Massage
  - Bäckerei Caffè Latte
  - HWP Handwerkprofis
  - Rüetex Textilreinigung

### 6) Higher-level project direction
- `/home/marco/.openclaw/workspace/projects/zurich-outreach-playbook.md`
- Clear goal: recover pipeline, re-publish/regenerate strongest mockups first, then prep outreach copy

## What is missing / broken

### 1) No clean single source of truth
There are conflicting lead lists:
- `pipeline.md` says 9 verified no-website leads
- `verified_leads_2026-03-13.md` says only 4 were valid and discards Amiamo, Bar Nocciolina, CoMa, etc.
- `contact_research_2026-03-13.md` and `contact_emails_2026-03-13.md` also disagree on emails/Instagram findings

Bottom line: before outreach, each shortlisted target needs one fast re-verification pass.

### 2) URL-maintenance system is only half real
- `pipeline.md` says mockups auto-renew via cron
- but `scripts/maintain-urls.sh` only handles **2 businesses**:
  - Amiamo Caffè
  - old HWP archive

So the "auto-renewal" claim is not trustworthy for the full pipeline.

### 3) Outreach materials are not operationalized
There is strategy and some scripts in archive files, but I did not find a clean current outreach folder with:
- finalized per-lead email copy
- per-lead DM copy
- call script checklist tied to the current 9-lead set
- status log showing who was actually contacted

### 4) Some mockups likely need a quick polish pass
The current mockups exist, but some appear generic or placeholder-heavy from the top of the HTML. Good enough for internal recovery, but the top 3 should be reviewed before sending.

## Best 3 immediate targets

### 1) Amiamo Caffè
**Why first:**
- Highest leverage: email + phone + Instagram
- Priority 9/10
- Independent cafe is a natural website sell
- Has a current local mockup: `/projects/lokaldigital/mockups/amiamo-caffe/index.html`

**Why it beats others:**
It is the easiest lead to contact through multiple channels and has a clean demo ready.

### 2) Asia Garden
**Why second:**
- Also has direct email + phone
- Priority 9/10
- Restaurants have obvious website value: menu, bookings, location, credibility
- Has local mockup: `/projects/lokaldigital/mockups/asia-garden/index.html`

**Caution:**
`leads_export.csv` notes "domain parked but no active website" — this needs a final quick verification so Marco does not pitch someone who is already mid-launch.

### 3) Bar Nocciolina
**Why third:**
- Priority 9/10
- Phone + Instagram gives a real path to contact
- Strong category fit: bars benefit from menus, events, ambience, reservation CTA
- Has local mockup: `/projects/lokaldigital/mockups/bar-nocciolina/index.html`

**Why this over the phone-only leads:**
The extra Instagram path lowers friction versus pure cold calling.

## Strong backup targets
If one of the top 3 fails re-verification:
- **Coiffeure Bavel's Hairstyles** — phone + Instagram, 9/10, mockup exists
- **Coiffure Sonja** — strong service-business fit, listed on booking platforms, but contact path is weaker
- **ESSENCEHAIR** — good category, but mostly phone-only

## Additional data needed before outreach

For each of the top 3, collect/confirm:
1. **Does a real website exist right now?**
   - especially Amiamo and Asia Garden
2. **Best active contact channel**
   - email still valid?
   - Instagram handle active and clearly theirs?
3. **Owner/manager name**
   - outreach will land better if personalized
4. **One concrete business pain point**
   - no menu online, no booking flow, weak Google presence, no event visibility, etc.
5. **Mockup quality check**
   - remove placeholders, verify contact details, ensure copy feels tailored
6. **Current live demo URL plan**
   - either re-publish stable URLs or use screenshots/PDFs instead of fragile 24h links

## Recommended recovery sequence
1. Re-verify Amiamo, Asia Garden, Bar Nocciolina in one short pass
2. Open and polish those 3 mockups only
3. Publish them with a reliable link strategy
4. Write one tailored outreach message per business
5. Track contact status in a single current CRM/pipeline file

## Verdict
The project already has enough material to restart immediately. The real missing piece is not more leads — it is cleaning the truth layer. Once the conflicting verification is resolved, Marco can start with **Amiamo Caffè**, **Asia Garden**, and **Bar Nocciolina** without rebuilding the whole machine.
