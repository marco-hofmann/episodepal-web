---
name: ui-ux-design
description: Modern UI/UX design principles, patterns, and best practices for web and mobile applications. Use when building interfaces, choosing layouts, colors, typography, responsive behavior, accessibility patterns, micro-interactions, or reviewing product UI decisions before implementation.
---

# UI/UX Design

Use this skill to design cleaner, more usable interfaces for web and mobile apps.

For deeper reference material, read `UI_UX_MASTER_GUIDE.md` in this skill directory when needed.

## Core principles

### 1. Start mobile-first
- Design from the smallest screen upward.
- Default to single-column layouts.
- Expand only when space justifies it.

Suggested breakpoints:
- `576px` phone
- `768px` tablet
- `992px` laptop
- `1200px` desktop

### 2. Build clear hierarchy
Use:
- size
- contrast
- spacing
- proximity
- color emphasis

### 3. Use whitespace aggressively
- Space on an 8px rhythm when possible.
- Section spacing: `48–64px`
- Card padding: `24–32px`

## Quick reference

### Color system
Define:
- primary color scale
- neutral grays
- semantic colors for success, warning, and error

### Typography scale
- `text-xs`: 12px
- `text-sm`: 14px
- `text-base`: 16px
- `text-lg`: 18px
- `text-xl`: 20px
- `text-2xl`: 24px
- `text-3xl`: 30px
- `text-4xl`: 36px
- `text-5xl`: 48px

Use at most two font families unless there is a strong reason not to.

### Layout patterns
- CSS Grid for page structure
- Flexbox for component internals
- `repeat(auto-fit, minmax(280px, 1fr))` for flexible card grids

### Micro-interactions
- Hover: subtle scale or emphasis
- Press: slight shrink/tactile response
- Duration: `0.2–0.3s`
- Prefer animating `transform` and `opacity`

### Accessibility
- Text contrast: `4.5:1` minimum
- Large text: `3:1`
- Visible keyboard focus
- Logical tab order
- Labels for interactive controls

## Tailwind / shadcn guidance

### Typical setup
```bash
npx create-next-app@latest project-name --typescript --tailwind --app
cd project-name
npx shadcn@latest init
```

### Good defaults
- Prefer design tokens over arbitrary values.
- Use responsive utilities instead of one-off CSS.
- Include dark mode states where appropriate.

## Pre-build checklist

Before implementation, confirm:
- color palette
- typography scale
- component approach
- responsive plan
- accessibility checks
- interaction states
- layout structure

## Inspiration references
Study products like:
- Linear
- Stripe Dashboard
- Vercel
- Notion

## Five useful rules
1. Contrast creates hierarchy.
2. Whitespace creates calm.
3. Consistency builds trust.
4. Feedback confirms action.
5. Accessibility is part of quality.
