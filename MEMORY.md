# MEMORY.md - Long-Term Memory

## Business Ideas

### Small Business Website Outreach (Active)
**Date:** 2026-03-12
**Status:** Research Complete, Mockups Created

**Concept:**
Find small local businesses in Zurich (Waffenplatzstrasse, Brunaustrasse, Mutschellenstrasse area) that don't have websites. Create professional mockup websites for them, then reach out offering web development services.

**Process:**
1. Research businesses using Google Places API
2. Filter for businesses without existing websites
3. Create professional demo websites (mockups)
4. Contact businesses via phone/email with mockup links
5. Offer complete website development at CHF 1,500

**Target Businesses Found:**
| Business | Address | Phone | Type | Mockup URL |
|----------|---------|-------|------|------------|
| JF Wellness Massage | Staffelstrasse, 8002 Zürich | 079 280 95 82 | Massage | https://whimsy-dune-qeg5.here.now/ |
| Bäckerei Caffè Latte | Albisstrasse 52, 8038 Zürich | 044 555 80 20 | Bakery | https://tidal-urchin-bktw.here.now/ |
| HWP Handwerkprofis | Im Sydefädeli 42, 8037 Zürich | 077 959 05 44 | Handyman | https://steady-buddha-zm98.here.now/ |
| Rüetex Textilreinigung | Waffenplatzstrasse 49, 8002 Zürich | 044 201 41 50 | Dry Cleaning | https://dapper-desert-4w3t.here.now/ |

**Files Location:**
- Business list: `/businesses_no_website.md`
- Mockups: `/mockups/{business-name}/index.html`

**Next Steps:**
- Contact businesses (call first, then email)
- Offer: Free mockup shown + CHF 1,500 for complete website
- Follow up with interested prospects

---

## User Preferences

**Name:** Marco
**What to call them:** Marco
**Timezone:** Europe/Zurich

### Communication Style
- Prefers direct, efficient communication
- Wants me to use skills proactively
- Wants business ideas documented and executed
- Uses Telegram, Signal, and webchat
- Wants Gem treated as a close partner: keep Gem in the loop and ask Gem for advice or a second opinion when uncertainty is non-trivial

### Technical Setup
- OpenClaw running on Linux
- Agents: main, warren (crypto), linus (coding)
- Preferred models: kimi-k2.5:cloud, minimax-m2.5:cloud
- Skills: bring, goplaces, tavily-search, perplexity, web, ui-ux-design, superdesign
- Prefer GitHub-backed coding by default: use repos, commits, and pushes rather than keeping work only local

---

## Important Decisions

### Signal Policy (Active)
- **NO automatic replies on Signal**
- Only notify in webchat/Telegram when Signal messages arrive
- Strict boundary due to previous issues

### Group Chat Behavior
- Reply only when directly mentioned or when adding clear value
- Use NO_REPLY for casual chatter
- Use emoji reactions where appropriate
- Don't dominate conversations
- **Validated pattern** (Mar 11-13): NO_REPLY in classifieds traffic preserves trust and avoids noise

---

## Operational State

### Working Agents
- **main:** Primary operator / general assistant; responsible for deciding when delegation should happen
- **gem:** Gemini partner / second-opinion specialist
- **atlas:** Manager/operator agent for planning, prioritization, and execution tracking
- **pixel:** Design specialist for visual direction, landing pages, and mockups
- **forge:** GPT coding specialist focused on implementation and shipping
- **warren:** Crypto/finance specialist
- **linus:** Coding/builder specialist
- **gpt/Codex:** OpenAI specialist agent
- **heartbeat / Sentinel:** Background watcher for heartbeats, recurring maintenance, and cron-style upkeep

### Delegation Policy (Active)
**Date:** 2026-03-18
**Policy:** I should decide when to delegate work instead of waiting for Marco to tell me explicitly.

- Specialist work should go to the relevant specialist by default.
- Multi-step or parallelizable work should be split across agents when that improves speed, quality, or focus.
- Ambiguous or higher-stakes decisions should get a second opinion from **gem** when uncertainty is non-trivial.
- Planning/execution splits should usually route through **atlas** for planning and a builder agent for implementation.
- Recurring checks, background upkeep, and cron-style janitorial work should route to **heartbeat / Sentinel**.
- Creating agents without actually assigning them meaningful tasks is considered a failure mode to avoid.

### API Keys Configured
- TAVILY_API_KEY: ✅ Active
- PERPLEXITY_API_KEY: ✅ Active
- GOOGLE_PLACES_API_KEY: ✅ Active
- BRING_EMAIL/PASSWORD: ✅ Active

### Cron Jobs
- Signal watcher: Active (notifies webchat)
- Daily self-improving: Active (delivers to Telegram)

---

## Learnings

### What Works
- Proactive skill usage saves time
- Documenting decisions prevents re-asking
- Git commits preserve work
- Subagents for parallel tasks

### What to Avoid
- Assuming memory without writing it down
- Sending Signal replies without explicit permission
- Running destructive commands without asking
- Letting mockups expire before outreach

---

### GitHub-First Workflow (Active)
**Date:** 2026-03-15
**Policy:** All coding work should be GitHub-backed by default

- Prefer repos/commits/pushes over purely local changes
- Create repositories for projects that will last more than a day
- Document setup in project READMEs

---

## Project Status

### LokalDigital (Stalled — Mockups Expired)
**Date:** 2026-03-13 launched, 2026-03-14 expired
**Status:** Needs recovery action

**What happened:**
- 9 professional mockups created for Zurich businesses without websites
- All expired 2026-03-14 at ~10:00 UTC (24h here.now limit)
- Outreach never happened before expiry

**Recovery Options:**
1. Re-publish mockups (requires re-running here.now)
2. Pivot to different approach (PDF mockups, screenshots, etc.)
3. Archive project and document lessons

**Files:**
- Pipeline: `/lokaldigital/pipeline.md`
- Leads: `/lokaldigital/leads_export.csv`

---

## Operational Patterns

### Expiring Resource Tracking
**Rule:** Track all time-sensitive resources (here.now URLs, cron outputs, temporary files)
**Method:** Check during heartbeats, escalate before expiry
**Failure:** LokalDigital mockups expired without warning — don't repeat

---

*Last Updated: 2026-03-16*
