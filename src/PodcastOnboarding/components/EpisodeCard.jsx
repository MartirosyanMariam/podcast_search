import { COLORS, POP_ANIMATION } from "../styles.js";
import { stripHtml } from "../helpers.js";
import ArtTile from "./ArtTile.jsx";

/**
 * Selectable episode card. Brief §5.5.
 *
 * @param {{
 *   ep: import("../types.js").Episode,
 *   selected: boolean,
 *   onToggle: (ep: import("../types.js").Episode) => void,
 * }} props
 */
export default function EpisodeCard({ ep, selected, onToggle }) {
  const handleKey = (e) => {
    // Space and Enter both toggle. Prevent default to avoid page scroll on space.
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      onToggle(ep);
    }
  };

  return (
    <div
      onClick={() => onToggle(ep)}
      onKeyDown={handleKey}
      role="checkbox"
      aria-checked={selected}
      aria-label={`${ep.title} from ${ep.podcastName}`}
      tabIndex={0}
      style={{
        display: "flex",
        cursor: "pointer",
        userSelect: "none",
        background: COLORS.WHITE,
        borderRadius: 12,
        overflow: "hidden",
        border: `1.5px solid ${selected ? COLORS.PURPLE : COLORS.BORDER_DEFAULT}`,
        boxShadow: selected
          ? `0 0 0 3px ${COLORS.PURPLE_SELECTED_GLOW}`
          : COLORS.CARD_SHADOW,
        transition: "border-color .15s, box-shadow .15s",
      }}
    >
      {/* Artwork (left) */}
      <ArtTile src={ep.artworkUrl} bg={ep.bg}>
        {ep.duration && (
          <span
            style={{
              position: "absolute",
              bottom: 5,
              right: 5,
              background: "rgba(0,0,0,.54)",
              color: COLORS.WHITE,
              fontSize: 9,
              fontWeight: 500,
              padding: "2px 5px",
              borderRadius: 4,
              zIndex: 1,
            }}
          >
            {ep.duration}
          </span>
        )}
        {selected && (
          <div
            style={{
              position: "absolute",
              top: 5,
              left: 5,
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: COLORS.PURPLE,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1,
              animation: POP_ANIMATION,
            }}
          >
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
              <path
                d="M1 4L3.5 6.5L9 1"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </ArtTile>

      {/* Content (right) */}
      <div
        style={{
          flex: 1,
          padding: "10px 12px",
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          gap: 3,
        }}
      >
        {/* Source badge + 3-dot */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 6,
          }}
        >
          <span
            style={{
              background: COLORS.PURPLE_LIGHT,
              color: COLORS.PURPLE_MID,
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: ".4px",
              borderRadius: 6,
              padding: "3px 8px",
              textTransform: "uppercase",
              maxWidth: 155,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              flexShrink: 0,
            }}
          >
            {ep.podcastName}
          </span>
          <div
            aria-hidden="true"
            style={{ display: "flex", flexDirection: "column", gap: 2.5, flexShrink: 0 }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 3,
                  height: 3,
                  borderRadius: "50%",
                  background: COLORS.TEXT_DOT,
                }}
              />
            ))}
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: COLORS.TEXT_PRIMARY,
            lineHeight: 1.3,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {ep.title}
        </div>

        {/* Description */}
        {ep.description && (
          <div
            style={{
              fontSize: 11,
              color: COLORS.TEXT_MUTED,
              lineHeight: 1.4,
              display: "-webkit-box",
              WebkitLineClamp: 1,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {stripHtml(ep.description)}
          </div>
        )}

        {/* Genre row */}
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
          <span style={{ fontSize: 9, color: COLORS.TEXT_TAG_DIM }}>Genre</span>
          <span style={{ fontSize: 9, color: COLORS.TEXT_TAG_DIM }}>·</span>
          <span
            style={{
              background: COLORS.PURPLE_LIGHT,
              color: COLORS.PURPLE,
              fontSize: 9,
              fontWeight: 600,
              borderRadius: 20,
              padding: "1px 8px",
            }}
          >
            {ep.genre}
          </span>
        </div>
      </div>
    </div>
  );
}
