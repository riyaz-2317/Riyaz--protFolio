# Portfolio (static)

This is your static portfolio site. It automatically loads images from your existing project folders which are expected to be siblings of this `portfolio` folder (e.g. `AI-EMOJI`, `NEWS-READER IMAGES`, `WEBSITE-IMAGES`).

To run locally, serve the `portfolio` folder with a static server (important: do NOT open index.html via file:// — use HTTP):

```bash
cd "c:/Users/shaik/OneDrive/Desktop/PROTFOLIO/portfolio"
# using npm serve
npx serve .
# or using Python
python -m http.server 5500
```

The site reads `projects.json` to populate project cards. If you add more images to the existing folders, update `projects.json` accordingly or run a helper script to regenerate it.
