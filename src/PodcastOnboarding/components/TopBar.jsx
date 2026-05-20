import { COLORS } from "../styles.js";
import ProgressBar from "./ProgressBar.jsx";

/**
 * Top bar: Ella logo pill, optional back button, and segmented progress. Brief §5.1.
 *
 * @param {{
 *   onBack?: () => void,
 *   stepIndex: number,
 *   total: number,
 * }} props
 */
export default function TopBar({ onBack, stepIndex, total }) {
  return (
    <div
      style={{
        background: COLORS.WHITE,
        padding: "14px 18px 0",
        borderBottom: "0.5px solid rgba(0,0,0,.07)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 12,
          position: "relative",
        }}
      >
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            style={{
              position: "absolute",
              left: 0,
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#888",
              fontSize: 22,
              padding: 0,
              lineHeight: 1,
            }}
          >
            ‹
          </button>
        )}
        <div
          style={{
            background: COLORS.PURPLE,
            color: COLORS.WHITE,
            fontSize: 13,
            fontWeight: 500,
            padding: "4px 18px",
            borderRadius: 20,
          }}
        >
          Ella
        </div>
      </div>
      <ProgressBar current={stepIndex} total={total} />
    </div>
  );
}
