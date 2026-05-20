import { useState, useRef, useEffect } from "react";
import { COLORS } from "../styles.js";
import { searchPodcasts } from "../api.js";
import ArtTile from "../components/ArtTile.jsx";
import PodcastChip from "../components/PodcastChip.jsx";

/**
 * Step 1 — Podcast search. Brief §2, §5.7, §9, §10.
 *
 * @param {{
 *   selPods: import("../types.js").Podcast[],
 *   onAdd: (p: import("../types.js").Podcast) => void,
 *   onRemove: (id: string) => void,
 *   headingRef: import("react").RefObject<HTMLHeadingElement>,
 * }} props
 */
export default function Step1({ selPods, onAdd, onRemove, headingRef }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showDrop, setShowDrop] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const debRef = useRef(null);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  // Debounced search.
  useEffect(() => {
    clearTimeout(debRef.current);
    setErrMsg("");

    if (query.trim().length < 2) {
      setResults([]);
      setShowDrop(false);
      return undefined;
    }

    debRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const hits = await searchPodcasts(query);
        setResults(hits);
        setShowDrop(true);
      } catch {
        setErrMsg("Search failed — please try again.");
        setShowDrop(true);
      } finally {
        setSearching(false);
      }
    }, 400);

    return () => clearTimeout(debRef.current);
  }, [query]);

  // Close dropdown on outside click.
  useEffect(() => {
    const onMouseDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setShowDrop(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown, true);
    return () => document.removeEventListener("mousedown", onMouseDown, true);
  }, []);

  const selIds = new Set(selPods.map((p) => p.id));
  const vis = results.filter((p) => !selIds.has(p.id));

  const pick = (p) => {
    onAdd(p);
    setQuery("");
    setResults([]);
    setShowDrop(false);
    inputRef.current?.focus();
  };

  const hasQuery = query.trim().length >= 2;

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
        Find the podcasts<br />you love
      </h1>
      <p style={{ fontSize: 12, color: COLORS.TEXT_SECONDARY, margin: "0 0 16px" }}>
        Add as many as you like — Ella learns from all of them.
      </p>

      {/* Search input + dropdown */}
      <div ref={wrapRef} style={{ position: "relative", marginBottom: 14 }}>
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 11,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#bbb",
            fontSize: 14,
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          🔍
        </span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (vis.length > 0) setShowDrop(true);
          }}
          placeholder="Search a podcast you listen to…"
          autoComplete="off"
          spellCheck={false}
          aria-label="Search podcasts"
          style={{
            width: "100%",
            height: 42,
            borderRadius: 11,
            boxSizing: "border-box",
            border: `1.5px solid ${hasQuery ? COLORS.PURPLE : COLORS.BORDER_SEARCH}`,
            padding: "0 32px 0 32px",
            fontSize: 13,
            backgroundColor: COLORS.WHITE,
            color: COLORS.TEXT_PRIMARY,
            outline: "none",
            colorScheme: "light",
            WebkitAppearance: "none",
            boxShadow: hasQuery ? `0 0 0 3px ${COLORS.PURPLE_GLOW}` : "none",
            transition: "border-color .15s, box-shadow .15s",
          }}
        />
        {searching && (
          <span
            style={{
              position: "absolute",
              right: 11,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 10,
              color: "#aaa",
            }}
          >
            Searching…
          </span>
        )}

        {showDrop && (
          <div
            role="listbox"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "calc(100% + 5px)",
              background: COLORS.WHITE,
              border: `1px solid ${COLORS.BORDER_DEFAULT}`,
              borderRadius: 11,
              overflow: "hidden",
              zIndex: 200,
              boxShadow: "0 4px 20px rgba(0,0,0,.10)",
              maxHeight: 280,
              overflowY: "auto",
            }}
          >
            {errMsg ? (
              <div style={{ padding: 14, fontSize: 12, color: "#b00", textAlign: "center" }}>
                {errMsg}
              </div>
            ) : vis.length === 0 && !searching ? (
              <div
                style={{
                  padding: 14,
                  fontSize: 12,
                  color: COLORS.TEXT_HINT,
                  textAlign: "center",
                }}
              >
                We don't have this one yet — try another or skip
              </div>
            ) : (
              vis.map((p, idx) => (
                <div
                  key={p.id}
                  role="option"
                  aria-selected="false"
                  // onMouseDown + preventDefault keeps focus in the input so
                  // its blur handler doesn't close the dropdown before click fires.
                  onMouseDown={(e) => {
                    e.preventDefault();
                    pick(p);
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f7f6ff")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "9px 12px",
                    cursor: "pointer",
                    borderBottom:
                      idx === vis.length - 1 ? "none" : ".5px solid #f2f2f4",
                    transition: "background .1s",
                  }}
                >
                  <ArtTile src={p.artworkUrl} bg={p.bg} w={40} h={40} radius={8} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: COLORS.TEXT_PRIMARY,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {p.name}
                    </div>
                    <div style={{ fontSize: 10, color: COLORS.TEXT_HINT }}>
                      {p.host} · {p.genre}
                    </div>
                  </div>
                  <span style={{ color: COLORS.PURPLE, fontSize: 18, flexShrink: 0 }}>+</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Selected podcast chips (or empty state) */}
      {selPods.length === 0 ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            fontSize: 12,
            color: "#bbb",
            padding: "12px 14px",
            background: COLORS.WHITE,
            borderRadius: 12,
            border: "1.5px dashed #e0dfe8",
          }}
        >
          <span style={{ fontSize: 18 }}>🎧</span>
          Search and add your favorite podcasts
        </div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {selPods.map((p) => (
            <PodcastChip key={p.id} podcast={p} onRemove={onRemove} />
          ))}
        </div>
      )}
    </div>
  );
}
