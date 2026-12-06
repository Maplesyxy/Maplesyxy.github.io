# annabelle-website

Personal website for Annabelle Yao. Plain static HTML/CSS/JS, no build step.

## Files

- `index.html` — home: hero, stats, about, experience, research, projects
- `reads.html` — bookshelves; the books are listed in `reads-data.js` and drawn by `reads.js` (3D book adapted from [mawise/bookshelf](https://github.com/mawise/bookshelf), MIT)
- `organizations.html`, `awards.html` — their own pages; awards are grouped by year and filter by level
- `styles.css` — design tokens (light + dark), layout, responsive rules
- `script.js` — theme toggle, small-screen menu, nav highlight, hero and footer scroll parallax (CSS vars only), stats count-up, awards filter, one IntersectionObserver reveal; no libraries
- `assets/` — portrait, hero and backdrop photos, maple icon, research posters, `footer-range.webp` + `footer-fore.webp` (the two layers of the footer mountains)

The header and the green contact footer are repeated in each of the four HTML files; change them in all four.

## Preview locally

```sh
cd annabelle-website
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish on GitHub Pages

1. Create a repo named `Maplesyxy.github.io` (user site) or any repo name (project site).
2. Push these files to the `main` branch.
3. In the repo: Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. The site goes live at `https://maplesyxy.github.io/` (or `https://maplesyxy.github.io/<repo>/`).

## Editing content

Publications and projects are plain lists in `index.html`; organizations and awards are plain lists in their own
pages. To add something to the Reads page, add an entry at the top of a shelf in `reads-data.js` (or a new shelf).
