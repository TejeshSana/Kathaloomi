# Kathaloomi website

React + Vite. One page, three packages (React, Vite and the Telugu font).

## Run it on your computer

Needs [Node.js](https://nodejs.org) (LTS).

```
npm install
npm run dev
```

Open the address it prints. The page updates as you save files.

## Where to change things

| File | What is in it |
|---|---|
| `src/content.js` | All text, links and the list of stories |
| `src/styles.css` | Colour palette at the top, then the look of each section |
| `public/images/` | Logo and story covers (400 x 600 WebP) |
| `src/App.jsx` | Order of the sections |
| `src/Stories.jsx`, `src/Player.jsx`, `src/Muggu.jsx` | Story row, video player, the muggu around the logo |

**Add or change a story:** put the cover in `public/images/`, then edit the `stories` list in `src/content.js`.

## Put it online with Vercel

Import the GitHub repository in Vercel. It detects Vite by itself; click Deploy. Every push to `main` updates the site.
