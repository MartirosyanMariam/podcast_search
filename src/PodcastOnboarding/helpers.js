// Pure utility helpers. No React, no DOM.

/**
 * Deterministic pastel background colour derived from a string.
 * Used as a fallback when a podcast has no artwork URL (brief §4.2).
 * @param {string} str
 * @returns {string} CSS hsl() string
 */
export function hslBg(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = str.charCodeAt(i) + ((h << 5) - h);
  }
  return `hsl(${Math.abs(h) % 360}, 52%, 87%)`;
}

/**
 * Strip HTML tags and collapse whitespace.
 * The Claude API sometimes returns short HTML in episode descriptions.
 * @param {string | null | undefined} s
 * @returns {string}
 */
export function stripHtml(s) {
  return (s || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Parse a JSON string that may be wrapped in markdown code fences.
 * Returns null on failure so callers can fall back gracefully.
 * @param {string} text
 * @returns {unknown | null}
 */
export function parseJson(text) {
  try {
    const clean = text
      .replace(/```[\w]*\n?/g, "")
      .replace(/\n?```/g, "")
      .trim();
    return JSON.parse(clean);
  } catch {
    return null;
  }
}

/**
 * Format duration in seconds to "M:SS" or "H:MM:SS".
 * Kept here for future use (e.g., if a real RSS feed source is wired in).
 * @param {number} secs
 * @returns {string}
 */
export function formatDuration(secs) {
  if (!Number.isFinite(secs) || secs <= 0) return "";
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = Math.floor(secs % 60);
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}
