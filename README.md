# Mwewa Nkandu

Personal portfolio for Mwewa Nkandu, a BSc Computer Science (Network/Information Security) graduand at the University of Zambia, awaiting graduation in May 2027. It is a static site: HTML, CSS, and a small script for the theme toggle and mobile menu. No build step and no analytics.

After GitHub Pages is enabled, the site is [https://mwewankandu.github.io/](https://mwewankandu.github.io/).

## Edit the page

All visible copy is in `index.html`. Colours are the CSS variables at the top of `styles.css`. `script.js` stores the visitor's light or dark choice (`localStorage` key `theme`), opens the mobile menu, and reveals the CV links when `cv.pdf` is actually on the site.

Projects, skills, certifications, the timeline and the contact lines are ordinary HTML. Keep the wording factual. Do not add metrics, quotes or testimonials that are not already his.

### Contact details

These are already filled in:

- **Email** `mwewabarry1@gmail.com` is on the hero, in the contact section, and in the footer.
- **Phone** `+260 963 727 977` is in the contact section only.
- **LinkedIn** is on the hero, in the contact section, in the footer, and in the page's structured data.

To change one, edit the matching `mailto:`, `tel:`, or LinkedIn URL in `index.html`.

### Replace the CV

The current file is `cv.pdf` in the repo root. The header, hero, and contact links point at `/cv.pdf` and download it as `Mwewa_Nkandu_CV.pdf`. Replace `cv.pdf` with the new file and keep that name. The buttons stay hidden if `/cv.pdf` is missing or the server returns an HTML page instead of the PDF.

### Add a photo or project screenshots

Search for `TODO: photo` and `TODO: screenshot`. Put the files in `assets/` (screenshots under `assets/projects/`) and uncomment the marked markup. Use 16:10 images, at most 1600 pixels wide, and write an `alt` that describes the screen.

There is no contact form. GitHub Pages has no server, and a third-party form would add tracking. Contact is the email link, the phone number, and the GitHub and LinkedIn profiles.

## Run it locally

From this folder:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). Opening `index.html` as a file also works for a quick look. `404.html` uses root paths (`/styles.css`), so check that page through the local server at [http://localhost:8000/404.html](http://localhost:8000/404.html).

## Publish

In the repository settings, set GitHub Pages to deploy from the **main** branch and the **root** folder (`/`). This repo includes `.nojekyll`, so Pages serves the files as they are. `robots.txt` and `sitemap.xml` point at the public site URL.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The portfolio |
| `404.html` | Missing-page message |
| `styles.css` | Layout, light theme, dark theme |
| `script.js` | Theme toggle and mobile menu |
| `assets/og-image.png` | 1200×630 link-preview image |
| `assets/fonts/` | Self-hosted Inter and JetBrains Mono (SIL Open Font License) |
| `cv.pdf` | CV served at `/cv.pdf` and downloaded as `Mwewa_Nkandu_CV.pdf`. |
