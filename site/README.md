# Site

- **Look:** near-black on white, bold sans-serif headings, generous whitespace, light gray dividers, softly rounded surfaces. Tokens live in `site/styles.css`.
- **Emphasis:** accent color only for primary actions, selected controls, and key data. Status colors always come with a label.
- **Results:** [batch parse times](../src/updateResults/) beside [correctness](../src/verifications/defineCorrectness/) for the same runtime, fixture and package version. Rows run fastest first, timing errors last. Input size and data rows come from the [fixture](../src/generateFixture/) when its hash matches.
- **Options:** each row's icon opens a dialog with the parser options its timing was measured with.
- **Build:** [`npm run build`](../scripts/build/) renders committed results and inlines the stylesheet. Pushes to `main` deploy `dist/site/` to Pages.
