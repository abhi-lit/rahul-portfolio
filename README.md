# Rahul Creative's — Creative Portfolio

A premium, cinematic and interactive creative portfolio showcasing graphic design, advertising, product photography, architecture, video editing and motion graphics.

Rahul Creative's combines modern web design, immersive visuals, smooth animations and interactive experiences to bring creative projects to life.

## Features

- Premium cinematic website design
- Global purple and orange glowing cursor effects
- Interactive mouse hover animations
- Lenis smooth scrolling
- GSAP and ScrollTrigger animations
- Scroll-based reveal animations
- Cinematic parallax effects
- Instrument Serif typography
- Interactive project gallery with category filtering
- Full-screen image previews
- Individual film gallery cards
- Automatic video playback on mouse hover
- Muted looping video previews
- Clean video presentation without playback controls or play icons
- Responsive design for desktop, tablet and mobile
- Reduced-motion accessibility support
- Optimized local images and video assets

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js | Website framework |
| React | Interactive UI components |
| JavaScript | Website functionality |
| CSS3 | Styling and visual effects |
| GSAP | Advanced animations |
| ScrollTrigger | Scroll-based animations |
| Lenis | Smooth scrolling |
| Instrument Serif | Premium typography |

## Creative Portfolio

The portfolio showcases multiple creative disciplines:

- Graphic Design
- Brand Advertising
- Product Photography
- Social Media Design
- Architectural Visualization
- Video Editing
- Motion Graphics
- Creative Direction

## Film Gallery

The cinematic film gallery includes five individual video projects:

1. iPhone 18 Pro
2. Street Culture
3. Brand Attention
4. AI Agents
5. In Conversation

Each film automatically plays when the mouse enters its preview area and resets when the mouse leaves.

Videos are muted and loop continuously while hovered. Native video controls and play icons are removed to maintain a clean cinematic experience.

On touchscreen and reduced-motion devices, static poster images are displayed.

## Installation

### Requirements

- Node.js 22 or newer
- npm
- A modern web browser

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

The production-ready static website will be generated inside the `out/` directory.

## Project Structure

```text
rahul-creatives/
│
├── app/
│   ├── Header.jsx
│   ├── Portfolio.jsx
│   ├── FilmCard.jsx
│   ├── SmoothScroll.jsx
│   ├── Studio.jsx
│   ├── Scripts.jsx
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
│
├── public/
│   ├── assets/
│   │   ├── images/
│   │   ├── videos/
│   │   ├── fonts/
│   │   └── vendor/
│   └── studio.js
│
├── next.config.mjs
├── package.json
└── README.md
```

## Animations and Interactions

### Global Cursor Effects

A dynamic purple and orange glowing cursor trail follows the mouse throughout the website, creating an immersive interactive experience.

### GSAP Animations

GSAP powers the website's advanced motion effects, including:

- Hero entrance animations
- Scroll-triggered reveals
- Project card animations
- Cinematic transitions
- Parallax effects

### Lenis Smooth Scrolling

Lenis provides smooth scrolling and is synchronized with GSAP and ScrollTrigger for fluid scroll-based animations.

### Image Hover Effects

Portfolio images feature interactive hover transitions and smooth scaling effects.

### Video Hover Effects

Videos automatically play on mouse hover and stop when the cursor leaves. Only one film preview plays at a time.

## Performance

- Optimized WebP images
- Responsive image sizes
- Lazy-loaded portfolio images
- Locally bundled media assets
- Video playback only when required
- Automatic video pausing outside the viewport
- Data-saving and reduced-motion support

## Customization

To customize the website, edit the following files:

| File | Purpose |
|------|---------|
| `app/Header.jsx` | Hero section and navigation |
| `app/Portfolio.jsx` | Portfolio projects and film gallery |
| `app/FilmCard.jsx` | Video hover interactions |
| `app/globals.css` | Website design and hover effects |
| `app/SmoothScroll.jsx` | Lenis scrolling configuration |
| `public/studio.js` | Cursor effects and animations |
| `app/Studio.jsx` | Studio information |
| `app/layout.jsx` | Website metadata |

## Deployment

The website is configured for static export and can be deployed to:

- Vercel
- Netlify
- GitHub Pages with appropriate path configuration
- Cloudflare Pages
- Static web hosting services

## Development Notes

Run `npm install` to install Lenis and generate the dependency lockfile.

The production build and live browser behavior should be verified before deployment.

The Rahul Creative's branding is used throughout this README. Existing branding inside the website source files must be updated separately.

## Creative Vision

Rahul Creative's explores the intersection of design, technology and motion. The portfolio is designed to transform static creative work into an engaging digital experience through thoughtful typography, cinematic visuals and meaningful interactions.

---

Designed for creativity. Built for motion.

**Rahul Creative's — Design. Motion. Experience.**