# Knowledge Dump (Simple HTML)

- Add Markdown posts inside `/content/<category>/<file>.md`
- Push to `main`. The GitHub Action rebuilds `manifest.json` and publishes to GitHub Pages.
- No frameworks. Just static HTML + JS.

## Local quick test
Open `index.html` with a simple server so fetch() works:
```
python -m http.server 8080
```

Then visit http://localhost:8080
