# Gym Log

A personal phone app for tracking calories, planning the gym week, and logging weights and reps.
It is a plain web app (no build step, no server, no account). All data stays in the browser on your device.

## What it does

- **Today**: calories and protein against your daily targets, today's planned workout, bodyweight.
- **Food**: log food per day. Quick add, saved "my foods" for one-tap logging, and online search by name or barcode number (Open Food Facts).
- **Workout**: start the planned routine or an empty workout, log weight and reps per set, see last session's numbers, rest timer, new-record summary when you finish.
- **Plan**: build routines and assign them to days of the week. Three starter templates.
- **Records**: best weight, estimated 1-rep max and a progress chart per exercise; bodyweight trend; 7-day food averages.
- **Settings** (gear icon): targets, rest timer, kg/lb label, export and import a backup file.

## Run it

Any static file server works:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Put it on your phone

1. Host the folder as a static site (for example GitHub Pages: repository Settings, Pages, deploy from this branch, root folder).
2. Open the site on your phone.
3. Add it to the home screen (iPhone: Share, Add to Home Screen; Android: menu, Install app).

After the first visit it works offline.

## Your data

Data lives only in this browser's storage on this device. Use Settings, Export backup now and then, and before changing phones. A phone can clear a site's storage if it is not installed to the home screen.

## Files

- `index.html`, `styles.css`, `app.js`: the app.
- `sw.js`, `manifest.webmanifest`, `icons/`: offline support and home-screen install.
- `tests/e2e.js`: end-to-end test (needs Playwright and the app served on port 8765).
- `reports/`, `research_notes/`: earlier project research, not part of the app.
