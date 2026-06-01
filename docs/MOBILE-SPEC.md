# Settled — Mobile Design Spec

Reference research from 7 SaaS leaders (ClickUp, Linear, Notion, Stripe, Vercel, Attio, Pipedrive) at 390×844 (iPhone 14 portrait). Screenshots in `__qa/saas-research/`.

This spec applies **only to <768px viewports**. Desktop (md+ Tailwind) is finished and untouched.

---

## 7 Lessons from the field

1. **Mobile heroes don't show product UI.** Linear, Attio, ClickUp, Vercel, Notion and Pipedrive all skip the device mockup in the hero. Only Linear shows a real product screenshot, and it's full-width *below* the headline — never crammed into a sub-column. Trying to render a desktop dashboard at 390px is the canonical mobile sin.

2. **One hero visual that *isn't* the product.** Notion = mascot illustrations. Vercel = gradient triangle. Stripe = corner gradient wash. Pipedrive = sage colour block. The hero gets one piece of art and it carries the personality, not the data.

3. **Headlines are bigger than you think.** ClickUp ~36px, Attio 48-56px, Linear 48px, Pipedrive 32px bold green. Tight leading (1.0–1.05). Bold weight. Two-tone for rhythm — ClickUp goes black on the first phrase, 60% grey on the second; Stripe tints one word. Italic, colour, or weight shifts replace `<br>` line breaks as emphasis.

4. **Sub paragraph caps at ~20 words.** Linear 2 lines. Attio 3 lines. No one writes 30-word marketing prose under a mobile hero.

5. **CTA is full-width, stacked, vertical.** Attio's email input → "Send me a demo" sits in a full-bleed column. Notion stacks two CTAs vertically. Pipedrive uses one solid colour block. Side-by-side input + button only works at desktop widths.

6. **Eyebrow is either a tight pill or absent.** ClickUp omits the eyebrow entirely. Attio uses a small bordered pill ("Meet the Developer Platform, now with MCP"). Long uppercase tracked-out strips that wrap to two lines are the visual wallpaper of bad SaaS.

7. **Below the hero comes trust, not features.** ClickUp shows the app icon grid. Stripe shows the logo strip. Pipedrive shows checkmark proofs. Settled's lender marquee already does this — keep it in slot 2.

**Eureka:** A mobile SaaS hero is a poster, not a layout. Either the typography carries it (ClickUp, Attio, Pipedrive) or one beautiful visual carries it (Notion mascots, Vercel triangle). Settled has both: the Fraunces serif + the kitten illustration. The mistake was treating the kitten as decoration and trying to make the Deal Command Centre the visual. Flip it: kitten is the centerpiece, no device on mobile.

---

## Settled mobile vibe

> One paragraph: Settled on mobile should feel like a small, confident product brochure. The warm cream of a stationery store meets the typographic clarity of a serious CRM, with one piece of charm — the kitten — carrying the personality. Charcoal serif, sage accent, generous breathing room, no desktop UI shoved into a phone. It should read like someone who cares about both their craft and their customer made it.

---

## The mobile hero composition

Stacked vertically, full-width column, generous vertical rhythm:

```
┌──────────────────────────────────┐
│  [sticky nav, 56px]              │
├──────────────────────────────────┤
│                                  │
│  ◉ Eyebrow pill (sage-tinted)    │  // 24px top padding
│                                  │
│  THE CRM                         │  // 42px Fraunces
│  YOUR BROKERAGE                  │
│  *actually* OPENS                │  // sage italic accent
│                                  │
│       ┌─────┐                    │
│       │  🐱 │  KITTEN HERO       │  // ~160px tall, centered
│       └─────┘                    │  // soft drop shadow
│                                  │
│  Pipeline, AI agents, comms      │  // 16px muted, 2 lines max
│  and compliance, built for AU.   │
│                                  │
│  ┌────────────────────────────┐  │
│  │  you@yourbroking.com.au    │  │  // 48px input, full-width
│  └────────────────────────────┘  │
│  ┌────────────────────────────┐  │
│  │   Get early access  →      │  │  // 48px button, full-width
│  └────────────────────────────┘  │
│                                  │
│  ✓ Free teammates  ✓ AU-built   │  // 12px tight inline checks
│  ✓ Bring your aggregator        │
│                                  │
└──────────────────────────────────┘
```

### Type scale (mobile only)
- Eyebrow pill: 11px, weight 600, tracking 0.14em, sage on sage-soft
- H1: **42px** Fraunces, weight 500, leading 1.04, tracking -0.025em
- H1 accent ("actually"): same size, italic, sage primary
- Sub: 16px Inter, weight 400, leading 1.55, muted-fg, max ~18 words
- Email input: 16px (avoid iOS zoom), height 52px, radius 10px
- Primary CTA: 16px, weight 500, height 52px, radius 10px, full-width
- Microcheck row: 12.5px, muted-fg

### Vertical rhythm
- Section top: 24px
- Eyebrow → H1: 16px
- H1 → kitten: 24px
- Kitten → sub: 24px
- Sub → email input: 24px
- Email → button: 8px
- Button → checks: 16px
- Section bottom: 32px (then lender marquee starts)

### Kitten placement
**Centered, below the headline, ~160px tall.** This is the hero visual. Soft drop-shadow `drop-shadow(0 16px 40px rgba(20,30,28,0.15))`. Slow bob animation (the existing `kitten-bob` keyframe). Aria-hidden.

### What's removed on mobile
- Deal Command Centre device mockup (it's the wrong shape for 390px)
- Two-column grid (always single column)
- The wide "AGENTIC CRM FOR AUSTRALIAN MORTGAGE BROKERS" eyebrow (replaced with tight pill)
- Floating "3 drafts waiting on you" pill (it overflows)

---

## Mobile section pattern (applies to every section below the hero)

```
[generous top padding — 48px]

  ◉ Eyebrow pill      // optional, 11px sage on sage-soft

  Section heading     // 28px Fraunces, weight 500, leading 1.06
  on two lines

  Sub paragraph if    // 15px muted, leading 1.55, ≤24 words
  needed

  [content — 24px gap from sub]

[generous bottom padding — 48px]
```

### Card grids (5+ items)
Already implemented as `.swipe-row` on most pages. Keep as-is.

### Card grids (2-4 items)
Single column stack, gap 12px, full-width cards.

### CTA stripes (EmailCapture variant="stripe")
Stack vertically: heading → sub → input → button. Full-width. Padding 24px.

---

## CTA pattern

Email + button on mobile is **always stacked vertically, full-width**:

```html
<form class="space-y-2">
  <input class="w-full h-13" />
  <button class="w-full h-13 btn-teal">Get early access →</button>
</form>
```

Never side-by-side on <640px (currently it stacks at sm: but the stacking is too tight). Add 8px gap between.

---

## Anti-patterns (do not do)

1. **Two-column heroes on mobile** — even compressed they read as broken.
2. **Wide tracked uppercase eyebrows** — wrap awkwardly, look like a header banner gone wrong.
3. **Cramming desktop mockups into mobile** — render at full width below content if at all.
4. **Sub paragraphs over 25 words** — mobile reading falls off a cliff at line 3.
5. **Tiny disconnected mascots in corners** — the kitten is the hero visual, not a fly on the wall.
6. **Long checkbox rows that wrap to 2-3 lines** — they look like a forgotten footer.
7. **Using `text-[18px]` everywhere on mobile** — it bloats sections; use 15-16px for body, 28-42px for headings.
8. **Section padding of py-24 on mobile** — Section.astro is now py-14 base which is correct. Don't override back upward.

---

## Implementation strategy

The mobile branch lives in a **separate `<div class="lg:hidden">` block** inside the hero section, not as overrides on the desktop layout. This is the only safe way to ship without touching desktop.

Existing `hidden lg:grid` block stays as-is for desktop.

---

## Reference screenshots
- `__qa/saas-research/clickup-vp.png` — bold black headline + 60% grey emphasis
- `__qa/saas-research/linear-vp.png` — dark mode minimal type, screenshot below
- `__qa/saas-research/notion-vp.png` — character mascots above headline
- `__qa/saas-research/stripe-vp.png` — gradient art-directed
- `__qa/saas-research/vercel-vp.png` — centered, abstract gradient triangle
- `__qa/saas-research/attio-vp.png` — type-led, full-width stacked CTA
- `__qa/saas-research/pipedrive-vp.png` — sage colour block hero
