import { useState } from "react";

/**
 * Image tile that fades in when loaded, with a coloured background that
 * persists if the image is missing or errors. Brief §5.3.
 *
 * @param {{
 *   src?: string | null,
 *   bg: string,
 *   w?: number,
 *   h?: number,
 *   radius?: number,
 *   children?: import("react").ReactNode,
 * }} props
 */
export default function ArtTile({ src, bg, w = 106, h = 106, radius = 0, children }) {
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(false);

  return (
    <div
      style={{
        width: w,
        minHeight: h,
        borderRadius: radius,
        background: bg,
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {src && !err && (
        <img
          src={src}
          alt=""
          onLoad={() => setLoaded(true)}
          onError={() => setErr(true)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: loaded ? 1 : 0,
            transition: "opacity .3s",
          }}
        />
      )}
      {children}
    </div>
  );
}
