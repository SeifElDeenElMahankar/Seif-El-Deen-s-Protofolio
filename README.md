# Seif El-Deen — Portfolio

Dark-only static portfolio site for Seif El-Deen (game, web, software and embedded systems work).
Plain HTML, CSS and JavaScript — no frameworks, no build step.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, about, timeline, projects, contact |
| `Projects.html` | All real projects: games, websites, and software, with tags |
| `Roboto_Beta.html` | Roboto Beta project page |
| `In_The_Wrong_Place_And_Time.html` | In the Wrong Place and Time project page |
| `Elmahankar.html` | El Mahankar project page |
| `Store_Manager.html` | Store Manager project page (lightweight POS & inventory learning demo) |
| `contact.html` | Contact details and social links |
| `404.html` | Not-found page |

## Local preview

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000/>.

## Structure

```
.
├── index.html, contact.html, ...   # pages
├── style.css                       # single stylesheet (dark palette only)
├── site.js                         # reveal, scroll progress, header, hero parallax, timeline rail
├── images/                         # hero art (webp/jpg/png), avatar, favicon
├── Project_logos/                  # project covers and screenshots
├── robots.txt
└── sitemap.xml
```

## Notes

- The site is dark only: near-black paper, warm off-white ink, and a logo-red accent
  (`#f22a34` / `#ff4850`) sampled from the hero art. There is no theme toggle and no
  light theme; the old `sed-theme` and `gpe-theme` keys are removed on load.
- `index.html` follows the section order: hero → about → timeline → projects →
  contact. Motion is progressive: staged hero entrance, staggered scroll reveals,
  a scroll-linked timeline rail, gentle hero parallax/tilt, and header hide-on-scroll,
  all disabled under `prefers-reduced-motion`.
- The hero uses the new character art (`images/logo-hero.webp`, `.jpg`, and `.png`
  fallback); `images/logo-square.jpg` and `images/favicon.png` use the same art.
- `Store_Manager.html` follows the Store Manager README (features, tech stack,
  disclaimer, MIT, live demo, repository, latest release links). Its screenshots in
  `Project_logos/Store_Manager/` were captured from the live demo in dark mode.
- `Projects.html` lists only real, shipped or in-progress projects (placeholder
  experiment cards were removed).
- Responsive image variants (`-800`, `-1200`) are referenced with `srcset`.
- SEO/meta URLs point to
  `https://seifeldeenelmahankar.github.io/Seif-El-Deen-s-Protofolio/`.
  Update the canonical/OG URLs if the site moves to another domain.

## Deploying with GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
