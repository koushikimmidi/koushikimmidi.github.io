# Sri Koushik — Portfolio

Dark, red-accent portfolio. Every section is rendered by JavaScript from one data file.

## Edit content
Everything is in **`js/data.js`**: profile, contacts, projects, achievements, education, skills, certificates and the floating cursor labels. Save the file and refresh the page.

- **Add a certificate:** put the PDF in `assets/certs/` and a preview image in `assets/thumbs/`, then add an entry to `certificates`.
- **Project repo links:** set each project's `github` field to its repo URL.
- **Photo:** replace `assets/photo.jpg` (portrait, about 3:4).

## Run locally
```
python -m http.server 5500
```
Then open http://localhost:5500. You can also just double-click `index.html`.

## Deploy (free)
It's a static site, so you can push the folder to a GitHub repo and turn on **GitHub Pages**, or drag the folder onto **Netlify Drop** / **Vercel**.

Keyboard shortcuts on the site: `w` work · `j` journey · `a` about · `s` skills · `c` certs · `r` resume · `?` help.
