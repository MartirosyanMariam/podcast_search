import { COLORS, POP_ANIMATION } from "../styles.js";
import ArtTile from "./ArtTile.jsx";

/**
 * Pill chip representing a selected podcast. Brief §5.8.
 *
 * @param {{
 *   podcast: import("../types.js").Podcast,
 *   onRemove: (id: string) => void,
 *   variant?: "default" | "summary",
 * }} props
 *   `summary` variant hides the remove × (used on the Done screen).
 */
export default function PodcastChip({ podcast, onRemove, variant = "default" }) {
  const p = podcast;
  const isSummary = variant === "summary";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 5,
        background: COLORS.PURPLE_LIGHT,
        borderRadius: 20,
        padding: isSummary ? "5px 10px 5px 6px" : "5px 8px 5px 5px",
        animation: POP_ANIMATION,
      }}
    >
      <ArtTile src={p.artworkUrl} bg={p.bg} w={22} h={22} radius={5} />
      <span
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: COLORS.PURPLE_MID,
          maxWidth: 130,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {p.name}
      </span>
      {!isSummary && (
        <button
          type="button"
          onClick={() => onRemove(p.id)}
          aria-label={`Remove ${p.name}`}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: COLORS.CHIP_REMOVE,
            fontSize: 15,
            padding: 0,
            lineHeight: 1,
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}
