# Xiaoxu Yan — Portfolio (Simple App)

A small, dependency-free portfolio website built with the help of **GitHub Copilot**
during **MLH Global Hack Week: Open Source Week**, for the challenge
"Use GitHub Copilot to Build a Simple Application".

## What's inside

- `index.html` — page structure: hero, about, projects, skills, contact form
- `styles.css` — responsive layout with a light/dark theme (CSS variables)
- `script.js` — project rendering + category filters, theme toggle with
  `localStorage`, and contact-form validation

## Run it

No build step. Either open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Features

- Filterable project grid (All / Web / Automation / Tools)
- Dark mode toggle that remembers your choice
- Client-side validated contact form
