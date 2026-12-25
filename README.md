# Hassan Zaki — Portfolio

A standalone, responsive cinematic portfolio in English. No build tools, dependencies, CDN, or hosting credentials are required.

## Run and publish

1. Extract the entire ZIP into a folder.
2. Open `index.html` in a modern browser. Internet access is not required.
3. To publish on GitHub Pages or another static host, upload the entire extracted contents, including `assets/`, `styles.css`, `responsive.css`, `app.js` and `.nojekyll`. Do not upload just the HTML file. The relative asset paths work on repository subpaths as well as at a domain root.

## Content

- The supplied 62.33-second showreel is the featured film; its full audio is preserved in the web-optimized copy. The hero uses a separate, muted 18-second preview to avoid loading the full film on arrival.
- Six new motion highlight edits from the supplied `things` footage: MS Lab (5.03s), FutTalks (12.64s), Women in Tech (5.90s), HEPIQ (6s), ITEX (5.30s), Fire Gym (16.50s). These are short highlight cuts, not complete event films. They have no added audio. Each includes three graded frame stills and a poster.
- Ten supplied finished films are included separately, optimized for web playback with their existing soundtrack where present. Review the working titles before publicly publishing.
- The original portrait is retained as `assets/portrait.jpg`; the site uses the optimized `assets/portrait-web.jpg`.
- `EDIT-MANIFEST.json` records source filenames, shot trims, output dimensions/rate, and actual per-project grading settings. Raw source files remain untouched on the original drive.

## Motion and performance

The page uses lightweight CSS transitions, sticky scrollytelling, crossfading project imagery, restrained parallax, responsive project frames, lazy-loaded stills, and a single dedicated film player. Only the in-view hero preview plays automatically; it pauses if a film is opened or the tab is hidden. Reduced-motion and browser data-saver preferences are respected. All videos are H.264 MP4, compressed for web, with fast-start metadata. No external images or music were added.

## Customize

- `index.html`: introduction, profile, navigation, and contact handle.
- `app.js`: film/project names, descriptions, media filenames and categories.
- `styles.css`: main palette, typography and layout.
- `responsive.css`: small-screen layouts and responsive adjustments.
- `assets/media/`: optimized MP4 clips and actual poster/still frames.

No GitHub linking or publishing has been performed. Review the event labels, contact handle and rights/permissions to publish the supplied footage before going live.
