# Aether Studio — Technical Foundation

> AI Brand Identity Platform · Astro + Tailwind + Motion · Editorial Tech Luxury

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Development server (with HMR)
npm run dev
# → http://localhost:4321

# 3. Production build
npm run build
npm run preview
```

---

## Architecture Overview

```
src/
├── components/
│   ├── layout/
│   │   └── Navigation.astro       # Scroll-aware nav, mobile drawer
│   ├── bento/
│   │   ├── Hero.astro             # "Wow Factor" hero section
│   │   └── BentoCard.astro        # Reusable card primitive
│   ├── sections/                  # (add as you build)
│   │   ├── WhatItGenerates.astro
│   │   ├── BentoCapabilities.astro
│   │   ├── PromptToBrand.astro
│   │   ├── Gallery.astro
│   │   ├── Workflow.astro
│   │   ├── BrandTiers.astro
│   │   ├── Testimonials.astro
│   │   ├── FAQ.astro
│   │   ├── Journal.astro
│   │   └── Contact.astro
│   └── ui/                        # Atoms
│       ├── Button.astro
│       ├── Badge.astro
│       └── LiveDot.astro
├── layouts/
│   └── BaseLayout.astro           # HTML shell, SEO, skip link
├── pages/
│   ├── index.astro                # Homepage
│   └── lab.astro                  # Lab / experiments page
├── styles/
│   └── global.css                 # Design tokens, glass system, grain
└── scripts/
    └── reveal.ts                  # Shared IntersectionObserver logic
```

---

## Design System Reference

### Glass Hierarchy (3 levels — discipline enforced)
| Level | CSS Class | Blur | Use Case |
|-------|-----------|------|----------|
| 1     | `glass-1` | 4px  | Base panels, backgrounds |
| 2     | `glass-2` | 12px | Elevated cards, nav |
| 3     | `glass-3` | 24px | Tooltips, popovers, badges |

**Rule:** Never use blur > 24px. Hierarchy breaks if all levels feel the same.

### Colour Tokens (CSS Custom Properties)
```css
/* Background canvas */
--c-void, --c-ink, --c-dusk, --c-shadow

/* Neutral scale */
--c-stone, --c-pewter, --c-silver, --c-mist, --c-pearl, --c-white

/* Ice spectrum (primary accent) */
--c-frost, --c-ice, --c-glacier

/* Lilac spectrum (secondary accent) */
--c-deep-lilac, --c-lilac, --c-lavender, --c-bloom

/* Signal colours */
--c-signal, --c-aurora
```

### Typography
```
Display headlines → Cormorant Garamond (weight 300–400)
Interface text    → DM Sans (weight 300–500)
Code/mono         → JetBrains Mono (weight 300–400)

Headline: var(--text-hero)  = clamp(3.25rem, 7.5vw + 0.5rem, 8rem)
H1:       var(--text-h1)    = clamp(2.25rem, 4vw + 0.5rem, 4.5rem)
H2:       var(--text-h2)    = clamp(1.75rem, 3vw + 0.25rem, 3rem)
Lead:     var(--text-lead)  = clamp(1rem, 1.5vw + 0.125rem, 1.25rem)
```

---

## Wow Factor — "Adaptive Bento Canvas"

### Desktop Behaviour
1. **Parallax depth cards** — mouse cursor moves cards along Z-axis at different rates (`data-depth` attr)
2. **Scroll-driven perspective** — bento grid tilts in 3D as user scrolls (subtle, <2deg)
3. **Orb parallax** — background gradient orbs drift at different scroll speeds
4. **Typewriter prompt** — live simulated AI prompt cycles in Card B

### Mobile Behaviour  
- Hero grid collapses to 2-column layout, important cards prioritised
- Orb blurs reduced (mobile GPU performance)
- Parallax disabled (touch devices have different scroll model)
- Horizontal story rail replaces some bento cards (see `#bento-mobile` in Hero.astro)

### Accessibility
- `prefers-reduced-motion` disables all parallax + typewriter animations
- Cards maintain text contrast ≥ 4.5:1 (WCAG AA) against glass backgrounds
- Live region (`aria-live="polite"`) on prompt card for screen readers
- Bento region has `role="region"` + `aria-label`
- Skip link on BaseLayout for keyboard navigation

---

## Adding New Sections

```astro
---
// src/components/sections/Workflow.astro
---

<section
  id="workflow"
  class="relative py-24 sm:py-32"
  aria-labelledby="workflow-heading"
>
  <div class="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
    <!-- Section eyebrow -->
    <div class="flex items-center gap-3 mb-6" data-reveal>
      <div class="w-8 h-px bg-aether-stone"></div>
      <span class="text-label">How It Works</span>
    </div>

    <h2
      id="workflow-heading"
      class="display font-light text-aether-pearl tracking-tight"
      style="font-size: var(--text-h2)"
      data-reveal data-delay="1"
    >
      Your heading here
    </h2>

    <!-- Use BentoCard for content -->
    <BentoCard variant="panel" colSpan={4} label="Step 01" revealDelay={2}>
      <!-- slot content -->
    </BentoCard>
  </div>
</section>
```

Then import + add to `src/pages/index.astro`.

---

## Performance Notes

- **Motion lib** is code-split into its own chunk (see `astro.config.mjs`)  
- **Blur only applied at 3 levels** — reduces GPU composite layers
- **Grain via CSS pseudo-element** — single SVG data URI, no network request
- **Scroll handlers** use `passive: true` + `requestAnimationFrame` throttling
- **IntersectionObserver** for reveals — no scroll listener needed for most animations
- **Fonts** use `display=swap` + `preconnect` for minimal FOIT
- **`will-change: transform`** only on animating bento cards — not global

---

## Next Steps — Section Checklist

- [ ] `WhatItGenerates.astro` — icon grid + animated reveal
- [ ] `PromptToBrand.astro` — interactive demo island (React or Vue)
- [ ] `Gallery.astro` — masonry/lightbox output showcase
- [ ] `Workflow.astro` — numbered editorial steps
- [ ] `BrandTiers.astro` — pricing cards with feature diff
- [ ] `Testimonials.astro` — editorial pull-quotes
- [ ] `FAQ.astro` — accordion with smooth animation
- [ ] `Journal.astro` — article card grid
- [ ] `Contact.astro` — booking form + calendar embed
- [ ] `/lab` page — prompt sandbox island

---

## Extending the Design System

**Adding a new glass level?** Don't. Use one of the 3 defined levels, or reconsider the component hierarchy.

**Adding new colours?** Add to both `tailwind.config.js` (theme.extend.colors.aether) AND `src/styles/global.css` (:root block).

**Custom animations?** Add keyframes to `tailwind.config.js` under `theme.extend.keyframes`. Keep motion tied to `transform` and `opacity` — never animate `width`, `height`, `top`, `left` (layout thrashing).
