import { COLORS } from "../styles.js";
import EpisodeCard from "../components/EpisodeCard.jsx";
import SkeletonCard from "../components/SkeletonCard.jsx";

/**
 * Step 2 — Episode selection. Brief §2.
 *
 * Episodes are fetched and cached by the root component so navigating back to
 * Step 1 and forward again does not re-hit the API.
 *
 * @param {{
 *   episodes: import("../types.js").Episode[],
 *   loading: boolean,
 *   selEpIds: Set<string>,
 *   onToggle: (id: string) => void,
 *   showValidErr: boolean,
 *   headingRef: import("react").RefObject<HTMLHeadingElement>,
 * }} props
 */
export default function Step2({
  episodes,
  loading,
  selEpIds,
  onToggle,
  showValidErr,
  headingRef,
}) {
  const count = selEpIds.size;

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "18px 14px 110px" }}>
      <p
        style={{
          fontSize: 10,
          color: COLORS.PURPLE,
          fontWeight: 700,
          letterSpacing: ".8px",
          textTransform: "uppercase",
          margin: "0 0 4px",
        }}
      >
        Personalize
      </p>
      <h1
        ref={headingRef}
        tabIndex={-1}
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: COLORS.TEXT_PRIMARY,
          lineHeight: 1.25,
          margin: "0 0 5px",
          outline: "none",
        }}
      >
        Pick episodes that<br />sound interesting
      </h1>
      <p style={{ fontSize: 12, color: COLORS.TEXT_SECONDARY, margin: "0 0 14px" }}>
        We'll use these to build your library.
      </p>

      {count > 0 && (
        <div
          role="status"
          aria-live="polite"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: COLORS.PURPLE_LIGHT,
            borderRadius: 9,
            padding: "7px 12px",
            marginBottom: 10,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.PURPLE_MID }}>
            {count} episode{count !== 1 ? "s" : ""} selected
          </span>
          {count >= 2 && (
            <span style={{ fontSize: 11, color: COLORS.PURPLE }}>✦ Good to go!</span>
          )}
        </div>
      )}

      {showValidErr && (
        <div
          role="alert"
          style={{
            background: COLORS.WARN_BG,
            border: `1px solid ${COLORS.WARN_BORDER}`,
            borderRadius: 9,
            padding: "9px 12px",
            marginBottom: 10,
            fontSize: 11,
            color: COLORS.WARN_TEXT,
          }}
        >
          Pick at least 2 so we can personalize your library
        </div>
      )}

      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {[0, 1, 2, 3].map((i) => (
            <SkeletonCard key={i} />
          ))}
          <p
            style={{
              textAlign: "center",
              fontSize: 11,
              color: COLORS.TEXT_TAG_DIM,
              marginTop: 4,
            }}
          >
            Fetching episodes…
          </p>
        </div>
      ) : episodes.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "32px 0",
            fontSize: 12,
            color: COLORS.TEXT_HINT,
          }}
        >
          No episodes found — try selecting different podcasts
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {episodes.map((ep) => (
            <EpisodeCard
              key={ep.id}
              ep={ep}
              selected={selEpIds.has(ep.id)}
              onToggle={(e) => onToggle(e.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
