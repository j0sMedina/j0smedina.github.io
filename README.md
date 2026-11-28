# J0sMedina · Portfolio

Personal portfolio of Jose Medina, junior full stack web developer from Costa Rica.
Spanish first, with an English toggle.

**Stack:** React · Vite · Framer Motion · plain CSS · GitHub Pages

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run preview  # serve the build
```

## Where things live

```
src/
├── components/      Header, Hero, About, ProjectSection, ProjectVisual,
│                    Services, Contact, Footer, LanguageSwitcher,
│                    Reveal (scroll animations), Textures (SVG grain/stone/paper)
├── data/
│   ├── projects.js      projects shown on the page (add one = add an object)
│   ├── services.js      services and stack
│   └── translations.js  interface copy in ES and EN
├── hooks/useLanguage.jsx  language state, saved in localStorage
└── styles/
    ├── tokens.css       colors, fonts, spacing
    ├── global.css       layout and components
    ├── backgrounds.css  texture, light and depth layers
    └── animations.css   reduced-motion overrides
public/assets/
├── brand/emblem-gold.png
└── projects/<project-id>/   screenshots (.webp)
```

## Adding screenshots

1. Export them as `.webp`, around 1600 px wide for the main one and 800 px for thumbnails.
2. Put them in `public/assets/projects/<project-id>/`.
3. Set `src` in that project's `screenshots` list in `src/data/projects.js`,
   e.g. `src: 'assets/projects/puentes-fiscales/booking.webp'`.

## Deploying

Not deployed yet. When it's time:

1. Settings → Pages → Source: **GitHub Actions**.
2. Actions → **Deploy to GitHub Pages** → Run workflow.

To publish at `j0smedina.github.io`, rename the repo to `j0smedina.github.io`.
The build uses relative paths, so it works under either name.

## Design

Art direction "Materia & Luz" on top of the Gremio Elegante identity:
warm charcoal, ivory and brass, Cormorant Garamond / Manrope / IBM Plex Mono.
Animations respect `prefers-reduced-motion`.
