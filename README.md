# Rahul Creative's — Portfolio

A cinematic creative portfolio with the original artwork and five films, Instrument Serif typography, GSAP, ScrollTrigger and Lenis.

## Run locally
Use Node.js 22 or newer.

```sh
npm install
npm run dev
```
Open http://localhost:3000. Run `npm run build` for the static export in `out/`.

## Responsive interactions
- Desktop: glowing cursor trail, Lenis smooth scrolling, hover film previews.
- Touch devices: native scrolling, tap to preview or pause films, sticky expandable navigation, single-column galleries on small screens.
- GSAP: staggered hero lettering, navigation entrance, section heading reveals and toolkit cards. Reduced-motion preferences disable automatic motion.
- Film previews remain muted, without native player controls. Only one film plays at once.

## Customize
- `app/Header.jsx`: brand, hero and navigation.
- `app/Portfolio.jsx`: artwork and film content.
- `app/FilmCard.jsx`: film interactions.
- `app/Studio.jsx`: tools, disciplines and contact section.
- `app/globals.css`: responsive design and hover effects.
- `app/SmoothScroll.jsx`: Lenis configuration.
- `public/studio.js`: GSAP effects and public contact configuration.

The original media are bundled locally. Set public contact details before publishing. Dependency installation and production build could not be verified because the npm registry was unavailable in the editing environment.
