import { COLORS, SHIMMER_STYLE } from "../styles.js";

/**
 * Loading placeholder for an episode card. Brief §5.4.
 */
export default function SkeletonCard() {
  return (
    <div
      style={{
        display: "flex",
        background: COLORS.WHITE,
        borderRadius: 12,
        border: `1px solid ${COLORS.BORDER_CARD_LIGHT}`,
        overflow: "hidden",
      }}
    >
      <div style={{ ...SHIMMER_STYLE, width: 106, minHeight: 106, borderRadius: 0, flexShrink: 0 }} />
      <div
        style={{
          flex: 1,
          padding: "10px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div style={{ ...SHIMMER_STYLE, height: 10, width: "38%" }} />
        <div style={{ ...SHIMMER_STYLE, height: 14, width: "88%" }} />
        <div style={{ ...SHIMMER_STYLE, height: 10, width: "65%" }} />
        <div style={{ ...SHIMMER_STYLE, height: 9, width: "28%" }} />
      </div>
    </div>
  );
}
