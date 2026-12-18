# Site

- **Look:** near-black on white, bold sans-serif headings, generous whitespace, light gray dividers, softly rounded surfaces. Tokens live in `site/styles.css`.
- **Emphasis:** accent color only for primary actions, selected controls, and key data. Status colors always come with a label.
- **Results:** prominent, with test conditions beside them.
- **Build:** `npm run build` inlines the stylesheet, so `dist/site/index.html` opens standalone. Pushes to `main` and benchmark runs deploy it to Pages.
