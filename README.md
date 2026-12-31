# Manish Parihar, portfolio

Single-page portfolio built with React, Vite, Tailwind CSS 4 and three.js.

```sh
npm install
npm run dev      # local development
npm run lint
npm run build    # output in dist/
```

## Editing

- **Copy, projects, roles and links:** `src/data/portfolio.js`. Keep it in step with `public/resume.pdf`.
- **Project links:** add `links: [{ label: 'App Store', href: 'https://…' }]` to a project and they appear on the page. Without an `href`, the label shows as plain text.
- **Project panels and phone screens:** one file each in `src/components/projects/`. `index.jsx` orders the three main panels, `MoreProjects.jsx` the smaller cards below them.
- **The 3D background:** `src/scene/`, an app being built. In `workspace.js`, `MOODS` sets the dark and light colours, `SERVICES` the tiles around the phone, `appPieces` the app on its screen and `CODE` the editor. The `workspace-*.webp` stills in `src/assets/` stand in while it loads (`-tall` for portrait screens).
- **Colours and type:** the variables at the top of `src/index.css`.
- **Social preview:** `public/og.png`. Its absolute URL comes from Vercel's production domain at build time, or from `SITE_URL` elsewhere.

The typeface is Anek Latin by Ek Type, used under the SIL Open Font License (`src/assets/fonts/OFL.txt`).
