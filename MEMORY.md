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

### Technical Setup
- OpenClaw running on Linux
- Agents: main, warren (crypto), linus (coding)
- Preferred models: kimi-k2.5:cloud, minimax-m2.5:cloud
- Skills: bring, goplaces, tavily-search, perplexity, web, ui-ux-design, superdesign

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

---

## Operational State

### Working Agents
- **main:** Primary agent (kimi-k2.5:cloud)
- **warren:** Crypto/finance specialist (minimax-m2.5:cloud)
- **linus:** Coding/builder specialist (kimi-k2.5:cloud)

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

*Last Updated: 2026-03-12*
