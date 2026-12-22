# Excelligent website

The company website at [www.excelligent.co.uk](https://www.excelligent.co.uk/). It is plain HTML, CSS and JavaScript with no build step, published by GitHub Pages from `main`.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Cadmus Spelling | `product.html` |
| Pennyglass | `pennyglass.html` |
| Pennyglass privacy policy | `pennyglass-privacy.html` |
| Yummy Saving | `yummy-saving.html` |
| About and contact | `about.html` |
| Old demo address, forwards to `product.html#demo` | `demo.html` |

## Preview it

    python3 -m http.server 8000

Then open <http://localhost:8000/>.

## Things to know

- The header and footer are repeated in every page, so change them in all of them.
- Email links are written as `info [at] excelligent.co.uk` with `data-user` and `data-subject`. `script.js` turns them into real email links. Don't put the full address in the HTML, or spam bots can collect it.
- Pennyglass is described as in development. Its phone screen is a design concept with example figures.
- The people in the Cadmus screenshots are made up.
- `pennyglass-privacy.html` is the policy address given to Apple. Update its date whenever the wording changes.
- When adding a page, add it to `sitemap.xml`.
- The fonts are under the SIL Open Font License. See the licence files in `assets/`.
