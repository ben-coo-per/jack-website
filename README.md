# jack — website

Marketing site for **jack**, a two-person product studio in Brooklyn, NY.

Playing-card aesthetic: strict white / black / red palette, court-card corner
indices, sparse dot lattices, huge display type (Archivo Black + Instrument
Serif Italic), Lenis smooth scroll, GSAP ScrollTrigger choreography.

## Develop

```bash
npm install
npm run dev
```

## Build (static)

```bash
npm run build     # outputs to build/ via adapter-static
npm run preview
```

## Where things live

- `src/lib/styles/tokens.css` — palette, fluid type scale, card geometry, dot pattern
- `src/lib/components/` — one component per section + `Suit` / `CardCorner` / `PlayingCard` primitives
- `src/lib/motion/` — GSAP plugin registration and the Lenis ↔ ScrollTrigger wiring
- `src/lib/data/projects.ts` — the coming-soon deck (swap teasers as projects launch)
- `src/lib/data/founders.ts` — founder names/bios (placeholders — replace with real copy)

The contact email in `Footer.svelte` (`hello@jackstudio.co`) is a placeholder too.

All animation is progressive enhancement: with `prefers-reduced-motion` or no
JS, the page renders complete and fully static.
