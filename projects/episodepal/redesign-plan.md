# EpisodePal redesign plan

## Goal
Rebuild the landing page as a single high-end static experience in `index.html` using only HTML/CSS/JS and the existing screenshots in `images/`.

The redesign should feel:
- cinematic
- editorial
- collector-grade
- dark and confident
- product-first without looking like a generic startup site

It should **not** feel like:
- template SaaS
- glassmorphism playground
- neon crypto app
- AI landing page clone

## What exists today

### Strengths
- Already has the correct support/legal architecture for App Store use.
- Existing screenshots are solid and visually cohesive.
- Messaging is clear and easy to understand.
- Dedicated `support.html`, `privacy.html`, `terms.html`, and `eula.html` already exist.

### Weaknesses
- Current visual language is very close to modern default SaaS: blurred cards, gradient pills, mesh background, sticky app-style nav.
- Too many similar card treatments, so hierarchy gets flat.
- The brand is presented as “modern” but not memorable.
- The screenshot section works functionally, but it feels like a standard product carousel rather than a crafted story.
- The current page talks about features more than it creates a mood around being a great TV companion.

## Recommended design direction

## Core concept: “The private screening room”
Design the site like a premium film notebook / screening-room companion rather than a productivity app.

Visual cues:
- deep charcoal / ink / midnight blue backgrounds
- warm ivory typography instead of pure white everywhere
- restrained accent color pulled from the app’s teal mint UI
- subtle film-grain texture, vignette, spotlight gradients
- sharp framing, poster-like compositions, elegant separators
- oversized typography with smaller editorial captions
- device screenshots presented like curated exhibits, not floating app cards

This gives EpisodePal a more distinctive identity: less “software dashboard”, more “beautiful personal watch companion”.

## Brand moodboard

### Suggested palette
Use a restrained palette with one cool accent and one warm support tone.

- Background main: `#0b0d12`
- Background raised: `#12151b`
- Panel: `#171b22`
- Text primary: `#f3efe6`
- Text secondary: `#b9b4aa`
- Fine line / separators: `rgba(243,239,230,0.12)`
- Accent mint: `#67d7c4`
- Accent deep teal: `#1d8f88`
- Optional warm brass detail: `#a98a52`

### Typography direction
Avoid overly “tech” styling.

Recommended pairing:
- Display/headlines: `Cormorant Garamond`, `DM Serif Display`, or `Bodoni Moda`
- UI/body text: `Inter`, `Manrope`, or `IBM Plex Sans`

Best fit here:
- Headlines: **Cormorant Garamond**
- Body/UI: **Inter**

Why:
- Gives the page an editorial, premium-media feel.
- Contrasts nicely with the app UI screenshots, which are already modern and functional.
- Immediately separates the site from generic startup aesthetics.

## Recommended single-page structure

The homepage should still serve as both:
1. a marketing page
2. a compliant support destination gateway

Recommended section order:

1. **Header / utility nav**
2. **Hero manifesto**
3. **Screenshot gallery strip**
4. **Why EpisodePal exists**
5. **Feature chapters**
6. **Inside the app / interactive screenshot story**
7. **Support & trust block**
8. **Footer with legal + support links**

---

## 1) Header / utility nav

### Purpose
Minimal navigation with support credibility, not product-dashboard energy.

### Content
- Wordmark: `EpisodePal`
- Links:
  - Story
  - Features
  - Screens
  - Support
- Utility CTA:
  - `Get support`

### Behavior
- Transparent or near-transparent on load.
- Becomes solid and thin on scroll.
- No chunky gradient pill buttons.
- Keep it elegant and understated.

### UI pattern
- Thin horizontal rule under nav on scroll
- Small caps or spaced label styling for section links
- CTA styled as understated outline or ivory button, not a glowing blob

---

## 2) Hero manifesto

### Purpose
Lead with a stronger emotional promise, not generic “track your shows”.

### Content structure
- Eyebrow: `TV companion for serious watchlists`
- Main headline suggestion:
  - `A better memory for everything you watch.`
  - or `For people who never watch just one show.`
- Supporting copy:
  - Position EpisodePal as the calm place that remembers progress, upcoming episodes, what to watch next, and what deserves attention.
- Primary CTA: `Explore the app`
- Secondary CTA: `Open support`

### Visual structure
Two-column desktop layout:
- Left: manifesto copy
- Right: one dominant framed phone screenshot

Do **not** use floating glass stat cards.
Instead:
- Show the screenshot inside a refined “poster frame” or device plinth.
- Add very subtle caption labels around it, like exhibition notes.

### UI patterns
- Large serif headline, 3–5 lines max
- Small editorial meta row beneath CTAs, e.g.:
  - Track progress
  - Follow release dates
  - Build your watchlist
- Faint spotlight gradient behind the phone image
- Optional slow parallax on hero image only

---

## 3) Screenshot gallery strip

### Purpose
Immediately prove the app is real and visually polished.

### Structure
Horizontal strip of 3–5 vertical screenshot thumbnails using the existing PNGs.

Possible arrangement:
- Center one screenshot larger
- Two side screenshots slightly cropped / partially visible
- On mobile, turn into a snap-scroll rail

### Screenshot mapping
- `episode_pal_store_final_1.png` — My Series / progress overview
- `episode_pal_store_final_2.png` — episode tracking
- `episode_pal_store_final_3.png` — show details
- `episode_pal_store_final_4.png` — watchlist
- `episode_pal_store_final_5.png` — stats/settings

### UI patterns
- Each screenshot gets a tiny caption beneath it
- Use thin framed containers, not thick glowing cards
- Optional hover effect: raise slightly + sharpen shadow
- Optional JS: click thumbnail to focus the selected screenshot in the next section

---

## 4) Why EpisodePal exists

### Purpose
Explain the product through user frustration, not feature taxonomy.

### Layout
One strong text block with 2–3 supporting columns beneath.

### Messaging angle
Streaming apps are bad at:
- remembering where you left off
- surfacing what just came out
- helping you decide what to continue
- keeping an actual long-term watchlist tidy

EpisodePal should be framed as:
- your private watch ledger
- a calm control center for ongoing series
- a smarter way to return to shows without friction

### UI patterns
- Editorial text column with generous whitespace
- Three narrow supporting blocks separated by vertical rules
- No rounded feature cards here

Example block labels:
- `Remember`
- `Follow`
- `Return`

---

## 5) Feature chapters

### Purpose
Turn features into a sequence of richer “chapters” instead of a 6-card grid.

### Recommended format
Use **3 feature chapters**, each with one screenshot and one text column.
Alternate left/right layout.

### Chapter A — Keep every series in motion
Use screenshot 1.

Focus:
- progress across shows
- airing soon awareness
- quick status visibility

Suggested supporting bullets:
- See what’s active this week
- Know what is caught up and what is pending
- Resume without guesswork

### Chapter B — Dive into a show without losing context
Use screenshot 3 or 2.

Focus:
- detailed show page
- episode list
- cast/trailers/details
- mark-as-watched flow

Suggested supporting bullets:
- episode-level progress
- season context
- rich details without clutter

### Chapter C — Build a watchlist with intent
Use screenshot 4 and/or 5.

Focus:
- save shows for later
- measure watch habits
- maintain a more deliberate library

Suggested supporting bullets:
- plan what to watch next
- track watch time and completion
- keep casual chaos organized

### UI patterns
- Big section numbers: `01`, `02`, `03`
- Chapter labels like a magazine spread
- Screenshot pinned/sticky on scroll for desktop if feasible in CSS/JS
- Thin image border, subtle long shadow, no glass blur

---

## 6) Inside the app / interactive screenshot story

### Purpose
Keep one interactive section, but make it more museum-like than carousel-like.

### Recommended interaction
A **guided screenshot explorer**.

Layout:
- Left column: stacked list of app areas
- Right column: currently selected screenshot in a large device frame

Tabs/steps:
1. My Series
2. Episode Tracking
3. Show Details
4. Watchlist
5. Stats

When the user hovers/clicks a step:
- screenshot changes
- title/description update
- maybe a small transition with fade + slight slide

### Why this is better than the current carousel
- more intentional
- easier to scan
- feels premium and controlled
- better on desktop than a tiny dot-carousel

### UI patterns
- Vertical numbered menu
- active state marked by rule expansion or accent dot
- screenshot transition via opacity + transform only
- keyboard accessible buttons

---

## 7) Support & trust block

### Purpose
This section matters for App Store support URL requirements and should be extremely easy to find.

Even if `support.html` remains the dedicated support page, the homepage should clearly surface:
- support email
- support page link
- privacy policy
- terms
- EULA

### Recommended layout
A 2-column block near the bottom:

#### Left: Support card
Include:
- heading: `Need help?`
- short text explaining account help, bug reports, feature requests
- CTA: `Open support page`
- support email displayed plainly

#### Right: Review-friendly trust details
Include 3 concise rows:
- `Support URL available for App Store listing`
- `Privacy Policy`
- `Terms & EULA`

### Important App Store considerations
The redesign should preserve:
- a clearly visible route to support from the homepage
- a dedicated support page that is not hidden
- direct contact information
- stable legal links
- plain, crawlable HTML links (not JS-only navigation)

Recommended additions to strengthen compliance:
- Footer and header both link to `support.html`
- A short sentence like: `For App Store support inquiries, use the support page or email support@episodepal.app.`
- Ensure links work without JS

---

## 8) Footer

### Purpose
Close with confidence and utility.

### Structure
3 or 4 columns max:
- Brand / short product sentence
- Explore
- Support
- Legal

### Content
- EpisodePal wordmark
- One-line description
- Links to story/features/screens
- `support.html`
- `support@episodepal.app`
- `privacy.html`
- `terms.html`
- `eula.html`

### UI patterns
- Thin top border
- Smaller text scale
- muted colors
- no heavy card container

## Recommended component list

These are the components to build inside `index.html`.

### Global
- Sticky header
- Section divider system
- Editorial eyebrow label
- Primary CTA
- Secondary CTA
- Text/meta row

### Hero
- Manifesto copy block
- Framed hero phone mockup
- Micro-caption annotations

### Showcase
- Screenshot strip rail
- Thumbnail caption item

### Story / value
- Three-column value statement row
- Chapter section wrapper
- Feature bullet list
- Large chapter number marker

### Interactive section
- Screenshot explorer menu
- Screenshot display frame
- Caption/detail panel

### Support / compliance
- Support utility card
- Legal link list
- Contact row
- App Store support note

### Footer
- Footer nav groups
- Email links
- Legal links

## Specific UI patterns to use

## Patterns to emphasize

### 1. Editorial asymmetry
Avoid perfectly centered everything.
Use layouts where text blocks and screenshots feel composed, not templated.

### 2. Poster framing
Treat screenshots like posters or film stills:
- thin borders
- dark matte surrounds
- careful cropping
- generous negative space

### 3. Section title + side note
Each major section can have:
- a large title
- a slim side note/caption in smaller text
This creates a more designed, publication-style rhythm.

### 4. Fine-line dividers
Replace many cards with:
- horizontal rules
- subtle section boundaries
- column separators
This will help the page feel more premium.

### 5. Controlled accent usage
Use mint only to indicate:
- active states
- small detail highlights
- focused buttons or progress marks
Do not flood the entire site with accent gradients.

### 6. Texture over blur
If visual richness is needed, prefer:
- grain overlays
- soft radial light
- matte panels
- vignette shading
Instead of frosted glass blur everywhere.

### 7. Motion that feels quiet
Animation should be subtle:
- fade-up on scroll
- small image parallax
- section underline growth
- image swap transitions under 300ms

## Patterns to avoid
- giant glowing blobs as primary identity
- feature-card grid as the main storytelling device
- excessive rounded pills everywhere
- overuse of backdrop blur
- “trusted by” fake social proof section
- pricing-table style layouts
- testimonial clichés unless real quotes exist

## Responsive behavior

### Mobile
- Single-column layout first
- Hero screenshot below text
- Screenshot strip becomes horizontal snap rail
- Feature chapters stack with image above text
- Interactive explorer becomes tabs or segmented buttons
- Support section collapses into simple stacked blocks

### Tablet/Desktop
- Larger asymmetrical compositions
- Sticky screenshot behavior can appear from ~992px and up
- More whitespace between sections
- Side notes and editorial captions become visible

## Accessibility / implementation notes
- Maintain semantic sections with clear heading order.
- Ensure all screenshot alt text is meaningful.
- Keep contrast high against dark backgrounds.
- Use visible focus states for nav, buttons, and interactive screenshot controls.
- All core content must remain usable without animation.
- Links to support/legal pages should be standard anchor tags.
- Avoid relying on autoplay carousels; they reduce control and hurt accessibility.

## Recommended implementation approach in one static `index.html`

### CSS structure
Use CSS custom properties for:
- colors
- spacing scale
- border styles
- shadows
- typography sizes

Organize styles by section:
1. reset/base
2. typography
3. layout utilities
4. header
5. hero
6. screenshot strip
7. feature chapters
8. explorer
9. support/footer
10. media queries

### JS scope
Minimal vanilla JS only for:
- scroll-aware header state
- screenshot explorer switching
- optional reveal-on-scroll class toggles
- optional syncing between thumbnail strip and explorer

No framework behavior needed.

## Suggested content rewrite direction

### Better headline territory
Current copy is functional but a bit generic.
Move toward lines like:
- `A better memory for your watchlist.`
- `Keep every series in focus.`
- `For the people juggling five shows at once.`
- `Know what aired, what’s next, and where you left off.`

### Better tone
- calm
- clever
- slightly cinephile
- no startup hype language
- no “supercharge”, “seamless”, or “revolutionize” nonsense

## Final recommendation

The redesign should move from **“modern app landing page”** to **“premium TV companion brand page.”**

If implemented well, the result should feel like:
- a boutique entertainment product
- a beautifully composed static editorial page
- a trustworthy support destination for App Store reviewers and users

## Build priority order

1. Establish new visual system: palette, type, spacing, dividers
2. Rebuild hero with stronger framing and less SaaS styling
3. Replace feature-card grid with 3 feature chapters
4. Replace carousel with guided screenshot explorer
5. Integrate support/trust block prominently
6. Simplify footer and ensure support/legal links stay obvious

## Non-negotiables
- Keep `support.html` prominently linked
- Keep support email visible in homepage and footer
- Keep privacy, terms, and EULA links visible
- Use existing screenshots only from `images/`
- Everything must work as a static site with plain HTML/CSS/JS
