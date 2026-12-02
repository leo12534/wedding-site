# Daisy & Leo — Wedding Website

**Live:** https://leo12534.github.io/wedding-site/

The website for our wedding at Sea Cliff Manor, New York, on 30 May 2024. It gave guests, most of them flying in
from the UK, the schedule, accommodation, travel tips, an NYC guide, registry details and FAQs, with a
Spanish-language page for family.

The wedding has happened, so the site is now archived as a portfolio piece. RSVP and booking links are closed,
and private details (addresses, bank details, contact numbers) have been removed.

## What's in it

- **Animated hero.** A GSAP timeline drops in the ring, scales up the names and scatters the three photo frames
  into place. The frames then lift slightly as you scroll (ScrollTrigger).
- **Mouse-follow photos.** On desktop, the intro photos drift against the cursor in different directions and at
  different speeds, using `gsap.quickTo` so it stays smooth.
- **Schedule tabs without JavaScript.** The three days are switched with radio inputs and CSS only, and the
  wedding day is a vertical timeline with custom illustrated icons.
- **Accessible FAQ.** It uses native `<details>`/`<summary>`, so it works with the keyboard and screen readers and
  needs no JavaScript.
- **Respects reduced motion.** All decorative motion is turned off for visitors with
  `prefers-reduced-motion: reduce`.
- **Bilingual.** [`boda.html`](src/boda.html) is a one-page Spanish version for family.
- **Fluid type scale.** Font sizes use `clamp()` custom properties, so text scales smoothly from phone to desktop
  without breakpoint jumps.

## Tech

- Plain HTML, with no framework
- Plain modern CSS: native nesting, custom properties for design tokens, and `clamp()` for fluid type. It is split
  into 8 files by job (tokens, base, utilities, components, then sections and pages)
- GSAP 3 + ScrollTrigger, loaded from a CDN
- Build with npm scripts: PostCSS (postcss-import to join the files → Autoprefixer → cssnano) → copy assets
- Dev server: Browsersync with live reload
- Deployment: a GitHub Actions workflow builds the site and publishes it to GitHub Pages

## Project structure

```
src/
├── *.html              # one file per page
├── assets/
│   ├── img/            # WebP photos and SVG illustrations
│   └── js/scripts.js   # navigation + GSAP animation
└── css/
    ├── style.css          # entry point: imports the files below, in order
    ├── tokens.css         # design tokens: colours, fonts, type scale
    ├── base.css           # reset + typography
    ├── utilities.css      # container, flow spacing, even columns, helpers
    ├── components.css     # button, archive banner, map embed
    ├── header-footer.css  # navigation, header/hero and footer shared by every page
    ├── home.css           # intro and venue sections (home + Spanish page)
    ├── schedule.css       # schedule tabs and timeline
    └── pages.css          # accommodation, things to do, registry, FAQs
public/                 # build output (not committed)
```

## Running locally

Requires Node 20+.

```sh
npm install
npm start        # build, then watch and serve at http://localhost:3000
npm run build    # production build into public/
```

## Credits

Design and development by Leo. Photography by Craig McCann.
