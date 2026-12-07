# Christmas Gift Challenge 2026

The Known Challenge is a static event brief in Traditional Chinese. Checklist progress is stored in the visitor’s browser.

## Run locally

Run `python3 -m http.server 3000 --directory dist` from this directory and open `http://localhost:3000/`. No build step is needed.

## Update the event

Edit `dist/index.html`. The event date, venue, submission deadline and Creative Brief announcement are under 「日期、地點及限期」.

## GitHub Pages

Select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. Pushes to `main` publish `dist/`. The workflow can also be run manually from the Actions tab.
