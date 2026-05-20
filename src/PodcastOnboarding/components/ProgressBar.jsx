import { COLORS } from "../styles.js";

/**
 * Segmented progress bar. Brief §5.2.
 *
 * @param {{ current: number, total: number }} props
 *   `current` is the 0-based index of the active step.
 */
export default function ProgressBar({ current, total }) {
  return (
    <div style={{ display: "flex", gap: 4, paddingBottom: 12 }}>
      {Array.from({ length: total }).map((_, i) => {
        const bg =
          i < current ? COLORS.PURPLE
          : i === current ? COLORS.PROGRESS_ACTIVE
          : COLORS.PROGRESS_INACTIVE;
        return (
          <div
            key={i}
            style={{
              flex: 1,
              height: 3,
              borderRadius: 2,
              background: bg,
              transition: "background .3s",
            }}
          />
        );
      })}
    </div>
  );
}
