# Daisy & Leo — Wedding Website

**Live:** https://leo12534.github.io/wedding-site/

The website for our wedding at Sea Cliff Manor, New York, on 30 May 2024. It gave guests, most of them flying in
from the UK, the schedule, accommodation, travel tips, an NYC guide, registry details and FAQs, with a
Spanish-language page for family.

The wedding has happened, so the site is now archived as a portfolio piece. RSVP and booking links are closed,
and private details (addresses, bank details, contact numbers) have been removed.

## What's in it

- **Animated hero, in CSS only.** Keyframe animations drop in the header, spin in the ring, settle the names and
  pop the three photo frames into place one by one. The frames then rise slightly as you scroll, using a CSS
  scroll-driven animation. All motion shares one set of easing and duration tokens, and is switched off for
  visitors who prefer reduced motion.
- **Mouse-follow photos.** On desktop, the intro photos drift against the cursor in different directions and at
  different speeds. A few lines of JavaScript pass the mouse position to CSS, and a CSS transition does the easing.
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
- A small vanilla JavaScript file for the mobile menu and the mouse-follow photos, with no libraries
- Build with npm scripts: PostCSS (postcss-import to join the files → Autoprefixer → cssnano) → copy assets
- Dev server: Browsersync with live reload
- Deployment: a GitHub Actions workflow builds the site and publishes it to GitHub Pages

## Project structure

```
src/
├── *.html              # one file per page
├── assets/
│   ├── img/            # WebP photos and SVG illustrations
│   └── js/scripts.js   # mobile menu + mouse-follow photos
└── css/
    ├── style.css          # entry point: imports the files below, in order
    ├── tokens.css         # design tokens: colours, fonts, type scale
    ├── base.css           # reset + typography
    ├── utilities.css      # container, flow spacing, even columns, helpers
    ├── components.css     # button, archive banner, map embed
    ├── header-footer.css  # navigation, header and footer shared by every page
    ├── home.css           # hero, intro and venue sections (home + Spanish page)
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
