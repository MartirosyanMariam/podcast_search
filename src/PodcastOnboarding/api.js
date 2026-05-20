// Apple iTunes Search + Lookup APIs — the real data source.
//
// • No API key, no auth header. Apple serves CORS for browser callers.
// • Search   → /search?media=podcast&entity=podcast
// • Episodes → /lookup?id=<collectionId>&entity=podcastEpisode
//
// Rate limit: ~20 req/min per IP. The debounced search and cached
// episode list at the root component keep us well below that.

import { hslBg } from "./helpers.js";

const SEARCH_ENDPOINT = "https://itunes.apple.com/search";
const LOOKUP_ENDPOINT = "https://itunes.apple.com/lookup";

// Brief §9: "up to 6" results.
const MAX_PODCAST_RESULTS = 6;
// Brief §7.3: 3–4 episodes per podcast.
const MAX_EPISODES_PER_PODCAST = 4;

// ── Artwork ───────────────────────────────────────────────────────
// iTunes returns artworkUrl60/100/600. The 100 URL contains the
// substring "100x100bb" which we can rewrite to "600x600bb" for a
// crisp Retina-friendly image. This trick is well-documented and used
// by every podcast app.
function highResArtwork(item) {
  if (item?.artworkUrl600) return item.artworkUrl600;
  const base = item?.artworkUrl100 || item?.artworkUrl60 || null;
  if (!base) return null;
  return base.replace(/\/\d+x\d+bb\.(jpg|png)/i, "/600x600bb.$1");
}

// ── Normalisation ─────────────────────────────────────────────────
function normalisePodcast(item) {
  const id = String(item.collectionId ?? item.trackId ?? "");
  return {
    id,
    name: item.collectionName || item.trackName || "Untitled podcast",
    host: item.artistName || "Unknown publisher",
    genre: item.primaryGenreName || "Podcast",
    artworkUrl: highResArtwork(item),
    bg: hslBg(id || item.collectionName || ""),
    // Kept internal for scoring — stripped before returning to the UI.
    _feedUrl: item.feedUrl || null,
    _episodeCount: Number.isFinite(item.trackCount) ? item.trackCount : null,
  };
}

function durationFromMs(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return "";
  const secs = Math.floor(ms / 1000);
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

function normaliseEpisode(podcast, item) {
  return {
    id: String(item.trackId ?? item.episodeGuid ?? `${podcast.id}-${item.releaseDate}`),
    podcastId: podcast.id,
    podcastName: podcast.name,
    artworkUrl: highResArtwork(item) || podcast.artworkUrl,
    bg: podcast.bg,
    title: item.trackName || "Untitled episode",
    description: item.description || item.shortDescription || "",
    duration: durationFromMs(item.trackTimeMillis),
    genre: podcast.genre,
    date: item.releaseDate || "",
  };
}

// ── Relevance scoring (lifted from the brief's reference impl) ────
// We don't surface the score in the UI yet, but use it to order results
// so a query like "AI" puts the AI-named shows above the generic ones.
function scorePodcast(query, p) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const has = (s, t) => s.toLowerCase().includes(t);
  let score = 0;
  if (terms.some((t) => has(p.name, t))) score += 50;
  if (terms.some((t) => has(p.host, t))) score += 25;
  if (terms.some((t) => has(p.genre, t))) score += 15;
  if (p._feedUrl) score += 10;
  if (Number.isFinite(p._episodeCount)) {
    if (p._episodeCount >= 100) score += 10;
    else if (p._episodeCount >= 20) score += 5;
  }
  return score;
}

// Drop internal-only fields so what we hand back matches the brief §6 shape.
function publicPodcast(p) {
  const { _feedUrl, _episodeCount, ...rest } = p;
  return rest;
}

// ── Public API ────────────────────────────────────────────────────

/**
 * Search the iTunes Podcast catalog.
 * @param {string} query
 * @returns {Promise<import("./types.js").Podcast[]>}
 */
export async function searchPodcasts(query) {
  const trimmed = (query || "").trim();
  if (trimmed.length < 2) return [];

  const params = new URLSearchParams({
    term: trimmed,
    media: "podcast",
    entity: "podcast",
    limit: "12",
    country: "US",
  });

  const res = await fetch(`${SEARCH_ENDPOINT}?${params}`);
  if (!res.ok) throw new Error(`iTunes Search ${res.status}`);
  const data = await res.json();

  const items = Array.isArray(data?.results) ? data.results : [];
  const seen = new Set();

  return items
    .map(normalisePodcast)
    .filter((p) => {
      if (!p.id || seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    })
    .map((p) => ({ ...p, _score: scorePodcast(trimmed, p) }))
    .sort((a, b) => b._score - a._score)
    .slice(0, MAX_PODCAST_RESULTS)
    .map(({ _score, ...p }) => publicPodcast(p));
}

/**
 * Look up recent episodes for a single podcast via the iTunes Lookup endpoint.
 * The first item in `results` is the podcast itself; the rest are episodes.
 * @param {import("./types.js").Podcast} podcast
 * @returns {Promise<import("./types.js").Episode[]>}
 */
async function fetchEpisodesFor(podcast) {
  const params = new URLSearchParams({
    id: podcast.id,
    entity: "podcastEpisode",
    // +1 because Apple includes the podcast wrapper as the first row.
    limit: String(MAX_EPISODES_PER_PODCAST + 1),
  });

  try {
    const res = await fetch(`${LOOKUP_ENDPOINT}?${params}`);
    if (!res.ok) return [];
    const data = await res.json();
    const items = Array.isArray(data?.results) ? data.results : [];
    return items
      .filter(
        (it) =>
          it?.kind === "podcast-episode" || it?.wrapperType === "podcastEpisode"
      )
      .slice(0, MAX_EPISODES_PER_PODCAST)
      .map((it) => normaliseEpisode(podcast, it));
  } catch {
    return [];
  }
}

/**
 * Fetch recent episodes for each selected podcast, in parallel.
 * Sorted by release date descending; duplicates removed.
 * @param {import("./types.js").Podcast[]} podcasts
 * @returns {Promise<import("./types.js").Episode[]>}
 */
export async function fetchEpisodes(podcasts) {
  if (!Array.isArray(podcasts) || podcasts.length === 0) return [];

  const lists = await Promise.all(podcasts.map(fetchEpisodesFor));
  const flat = lists.flat();

  const seen = new Set();
  return flat
    .filter((e) => {
      if (!e.id || seen.has(e.id)) return false;
      seen.add(e.id);
      return true;
    })
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
}
