import { useEffect, useRef } from "react";
import { COLORS } from "../styles.js";
import PodcastChip from "../components/PodcastChip.jsx";

/**
 * Step 4 — Done screen. Fires `onComplete` exactly once when it mounts so the
 * parent onboarding flow can advance.
 *
 * @param {{
 *   selPods: import("../types.js").Podcast[],
 *   selEpIds: Set<string>,
 *   episodes: import("../types.js").Episode[],
 *   onComplete?: (episodes: import("../types.js").Episode[], podcasts: import("../types.js").Podcast[]) => void,
 * }} props
 */
export default function Step4({ selPods, selEpIds, episodes, onComplete }) {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const picked = episodes.filter((e) => selEpIds.has(e.id));
    onComplete?.(picked, selPods);
  }, [episodes, selEpIds, selPods, onComplete]);

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 28px",
        gap: 18,
      }}
    >
      <div style={{ fontSize: 52 }} aria-hidden="true">✨</div>
      <div style={{ textAlign: "center" }}>
        <h2 style={{ fontSize: 19, fontWeight: 700, color: COLORS.TEXT_PRIMARY, margin: "0 0 6px" }}>
          Your library is ready!
        </h2>
        <p
          style={{
            fontSize: 13,
            color: "#777",
            margin: 0,
            lineHeight: 1.5,
          }}
        >
          {selEpIds.size} episode{selEpIds.size !== 1 ? "s" : ""} selected from {selPods.length} podcast
          {selPods.length !== 1 ? "s" : ""}.
          <br />
          Ella will personalize your content from these.
        </p>
      </div>
      {selPods.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 7,
            justifyContent: "center",
            marginTop: 4,
          }}
        >
          {selPods.map((p) => (
            <PodcastChip key={p.id} podcast={p} onRemove={() => {}} variant="summary" />
          ))}
        </div>
      )}
    </div>
  );
}
