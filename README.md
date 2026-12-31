# Manish Parihar, portfolio

Single-page portfolio built with React, Vite and Tailwind CSS 4.

```sh
npm install
npm run dev      # local development
npm run lint
npm run build    # output in dist/
```

## Editing

- **Copy, projects, roles and links:** `src/data/portfolio.js`. Keep it in step with `public/resume.pdf`.
- **Project links:** add `links: [{ label: 'App Store', href: 'https://…' }]` to a project and they appear on the page.
- **Colours and type:** the variables at the top of `src/index.css`.
- **Social preview:** `public/og.png`. Its absolute URL comes from Vercel's production domain at build time, or from `SITE_URL` elsewhere.

The typeface is Anek Latin by Ek Type, used under the SIL Open Font License (`src/assets/fonts/OFL.txt`).
