import { useState, useEffect, useRef } from "react";
import { COLORS } from "../styles.js";

const TRANSITION_MS = 1600;

/**
 * Step 3 — "Building your library…" transition moment. Brief §12.
 *
 * @param {{ onDone: () => void }} props
 */
export default function Step3({ onDone }) {
  const [prog, setProg] = useState(0);
  // Hold the latest onDone in a ref so the effect can stay deps-free without
  // risking a stale closure.
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const start = Date.now();
    let raf = 0;
    let timeout = 0;

    const tick = () => {
      const p = Math.min((Date.now() - start) / TRANSITION_MS, 1);
      setProg(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timeout = setTimeout(() => doneRef.current?.(), 200);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 28px",
        gap: 22,
      }}
    >
      <div style={{ fontSize: 52 }} aria-hidden="true">🎧</div>
      <div style={{ textAlign: "center" }}>
        <h2 style={{ fontSize: 19, fontWeight: 700, color: COLORS.TEXT_PRIMARY, margin: "0 0 6px" }}>
          Building your library…
        </h2>
        <p style={{ fontSize: 12, color: COLORS.TEXT_SECONDARY, margin: 0 }}>
          Personalizing content based on your picks
        </p>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(prog * 100)}
        style={{
          width: "100%",
          height: 4,
          borderRadius: 2,
          background: COLORS.PROGRESS_INACTIVE,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            background: COLORS.PURPLE,
            borderRadius: 2,
            width: `${(prog * 100).toFixed(1)}%`,
            transition: "width .05s linear",
          }}
        />
      </div>
    </div>
  );
}
