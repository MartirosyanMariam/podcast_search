# Ella — Podcast Onboarding (local dev scaffold)

A runnable Vite + React project around the `PodcastOnboarding` flow.

## Quick start

```bash
cd ella-podcast-onboarding
rm -rf node_modules dist     # only needed once if you got these from my sandbox
npm install
npm run dev
```

Open http://localhost:5173.

## How it gets data

It calls the **Apple iTunes Search + Lookup APIs** directly from the browser. No API key, no auth header, no proxy:

- **Search** — `GET https://itunes.apple.com/search?term=<q>&media=podcast&entity=podcast&limit=12&country=US`
- **Episodes** — `GET https://itunes.apple.com/lookup?id=<collectionId>&entity=podcastEpisode&limit=5`

Apple serves `Access-Control-Allow-Origin: *` on both endpoints, so this works from any localhost dev server.

A relevance score (title hit > publisher hit > genre hit, plus a small bonus for "has RSS feed" and "large episode archive") is computed for each search result before the top 6 are returned. The scoring logic is in `src/PodcastOnboarding/api.js`.

### Rate limits

Apple throttles at roughly 20 requests/minute per IP. The 400 ms debounce on the search input plus the episode cache at the root component keep us well under that for normal use.

## Layout

```
src/
  main.jsx                    ← Mounts <EllaPodcastOnboarding> with example callbacks
  PodcastOnboarding/
    index.jsx                 ← Root component
    api.js                    ← Apple iTunes Search + Lookup wrapper
    helpers.js                ← hslBg / stripHtml / parseJson / formatDuration
    styles.js                 ← Design tokens + keyframes
    types.js                  ← JSDoc typedefs
    components/               ← TopBar, ProgressBar, ArtTile, EpisodeCard, …
    steps/                    ← Step1, Step2, Step3, Step4
    mock-data.js              ← (deprecated, safe to delete)
```

## What the callbacks do

`main.jsx` wires `onComplete`, `onSkip`, and `onBack` to `console.log` plus a final `alert`. Open the browser devtools console to watch the brief §15 props firing.

## Try it

In the search field, try: `daily`, `huberman`, `lex fridman`, `acquired`, `hard fork`, `business`, `psychology`, `history`. The results are live from Apple's catalog — same data that powers Apple Podcasts and Overcast.
