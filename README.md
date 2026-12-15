# RAGO — portfolio

Director, DOP and editor, Manchester. Live at https://ragodag.github.io/Rago.portfolio/

Plain HTML/CSS/JS — no build step. GitHub Pages serves it straight from the `main` branch.

## Folder layout

```
index.html, style.css, script.js, 404.html
assets/
  fonts/fluo-gums.woff2     headings font
  portrait.jpg              Polaroid (intro + INFO)
  cursor.png                round cursor
  previews/clip-N.mp4       hover clips (muted, ~12s, ~1.5MB each)
  thumbs/clip-N.jpg         still for each clip
  favicon.svg, apple-touch-icon.png, share.jpg
```

File names are case-sensitive on GitHub Pages — keep them lower case.

## Editing content (top of script.js)

- **PORTFOLIO** — main music videos. Each project has `title`, `artist`, `link` (YouTube),
  `description`, `year`, `place`, `runtime`, `credits` (e.g. `[["Director","Rago"]]`) and `clips`.
- **PORTFOLIO_ORDER** — the order tiles appear in the grid (clip names, or `slug#n` for YouTube frames).
- **CREDITS**, **STORYTELLING**, **VFX** — one tile per project.
- Leave a field as `""` and it simply won't show. A project with `link:""` shows "FULL VIDEO COMING SOON".

## Adding a new clip

1. Export a short clip (~10s), compress it to mp4 (H.264, no audio, under ~2MB).
2. Save it as `assets/previews/clip-30.mp4` and a still as `assets/thumbs/clip-30.jpg` (800px wide).
3. Add `"clip-30"` to the project's `clips` list and to `PORTFOLIO_ORDER`.

Projects without clips use YouTube frames automatically.

## Uploading

Upload the whole folder keeping the `assets/` structure (drag the folders onto "Add file → Upload files").
