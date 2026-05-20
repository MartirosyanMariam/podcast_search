// JSDoc typedefs shared across the onboarding flow (brief §6).
// Importing this file as a side-effect is fine; nothing is exported at runtime.

/**
 * @typedef {Object} Podcast
 * @property {string} id            iTunes collectionId as string, or a generated unique string.
 * @property {string} name          Exact podcast name.
 * @property {string} host          Host or publisher name.
 * @property {string} genre         Primary genre (e.g. "Technology").
 * @property {string | null} artworkUrl  iTunes artwork URL (600x600 preferred) or null.
 * @property {string} bg            CSS hsl() fallback background colour.
 */

/**
 * @typedef {Object} Episode
 * @property {string} id            Unique episode identifier.
 * @property {string} podcastId     Matching Podcast.id.
 * @property {string} podcastName   Podcast name (shown in card badge).
 * @property {string | null} artworkUrl  Artwork URL (same as podcast artwork) or null.
 * @property {string} bg            CSS hsl() fallback background colour.
 * @property {string} title         Episode title.
 * @property {string} description   One-sentence description (HTML stripped on render).
 * @property {string} duration      Formatted string e.g. "42:15" or "1:22:08".
 * @property {string} genre         Podcast genre.
 * @property {string} date          ISO date string used for sort order.
 */

/**
 * @typedef {Object} OnboardingProps
 * @property {(episodes: Episode[], podcasts: Podcast[]) => void} [onComplete]
 *   Fired after the build animation completes. Receives the user's final picks.
 * @property {() => void} [onSkip]
 *   Fired when the user taps "Don't see yours? Skip this step →".
 * @property {() => void} [onBack]
 *   Fired when the user taps back from Step 1 (the only point where back exits the flow).
 * @property {number} [currentStep]
 *   0-based index of where this flow sits in the parent onboarding (default 3 → step 4 of 7).
 * @property {number} [totalSteps]
 *   Total number of steps in the parent onboarding (default 7).
 */

export {};
