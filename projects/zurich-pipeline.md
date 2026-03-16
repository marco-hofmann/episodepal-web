# Zurich Outreach Pipeline

**Last updated:** 2026-03-16
**Goal:** turn Zurich small-business leads into active outreach before demos expire.

## Stages

### 1) Source + qualify leads
- Find local businesses with no site / weak site
- Confirm contact path: email, phone, IG, WhatsApp
- Score for fit and speed

**Next actions**
- Rebuild / confirm top 10 Zurich leads
- Mark 3 highest-conviction targets for fresh demo work
- Drop weak / unreachable leads fast

### 2) Demo ready
- Create or refresh hosted mockup
- Add business-specific angle: trust, mobile, booking/contact clarity
- Log URL + expiry owner in `expiring-resources.md`

**Next actions**
- Re-publish the 3 strongest LokalDigital demos first
- Keep each demo tied to one named lead and one outreach message
- Do not host new demos without adding expiry metadata

### 3) Outreach queued
- Email / DM / call script prepared
- Demo URL checked live
- Follow-up dates set

**Next actions**
- Send first-touch outreach to leads with email first
- Prepare short DM/call variants for phone/social-only leads
- Record sent date and channel in the lead sheet

### 4) Follow-up active
- First touch sent
- One follow-up pending or sent
- Response status visible

**Next actions**
- Follow up 2-4 days after first touch
- If no response after second attempt, park lead unless strategic
- Promote warm replies to call / close stage immediately

### 5) Call / close
- Discovery call, quote, or build scope in progress
- Proposal tailored to business

**Next actions**
- Keep turnaround tight: same day if possible
- Reuse template pricing, customize only what matters

## Current operating focus
1. Recover from expired LokalDigital demos
2. Restore a clean top-3 shortlist
3. Re-send outreach only with live, checked URLs
4. Track every hosted asset with an expiry date

## Expiry-risk handling
- **Rule:** no hosted demo exists outside `projects/expiring-resources.md`
- **Minimum fields:** lead, URL, created, expected expiry, owner, replacement path, status
- **Escalation windows:**
  - **<72h left:** confirm URL still works and decide renew vs replace
  - **<24h left:** refresh or re-publish immediately; do not send new outreach with that URL
  - **Expired:** mark outreach blocked until replacement URL is live
- **Operational rule:** if a demo expires before outreach happens, treat it as pipeline damage, not a note
- **Preferred order:** renew/replace top 3 active demos before making new ones

## Simple status model
- `new` — lead found, not qualified
- `qualified` — worth pursuing
- `demo-live` — mockup live and tracked
- `outreach-sent` — first touch sent
- `follow-up` — waiting / nudging
- `reply` — lead engaged
- `won` / `lost` / `parked`
