// Shared design tokens for the Ella podcast onboarding flow.
// Source of truth: §4 of the implementation brief.

export const COLORS = {
  // Primary palette
  PURPLE:                "#6B63E1",
  PURPLE_LIGHT:          "#EEEDFE",
  PURPLE_MID:            "#534AB7",
  PURPLE_GLOW:           "rgba(107,99,225,0.10)",
  PURPLE_SELECTED_GLOW:  "rgba(107,99,225,0.12)",

  // Surfaces
  GRAY_BG:               "#f5f5f7",
  WHITE:                 "#ffffff",

  // Borders
  BORDER_DEFAULT:        "#e8e8e8",
  BORDER_SEARCH:         "#e0dff8",
  BORDER_CARD_LIGHT:     "#ebebeb",

  // Text
  TEXT_PRIMARY:          "#111111",
  TEXT_SECONDARY:        "#999999",
  TEXT_MUTED:            "#9e9e9e",
  TEXT_HINT:             "#aaaaaa",
  TEXT_DOT:              "#C0BED0",
  TEXT_TAG_DIM:          "#bbbbbb",

  // Progress bar
  PROGRESS_ACTIVE:       "#a8a3ed",
  PROGRESS_INACTIVE:     "#E2E1F8",

  // Warning alert
  WARN_BG:               "#FFF7ED",
  WARN_BORDER:           "#F5C97A",
  WARN_TEXT:             "#92600A",

  // Shimmer
  SHIMMER_LIGHT:         "#f0f0f0",
  SHIMMER_DARK:          "#e8e8e8",

  // Chip remove ×
  CHIP_REMOVE:           "#7068C4",

  // Card box-shadow
  CARD_SHADOW:           "0 1px 3px rgba(0,0,0,0.05)",
};

export const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', sans-serif";

export const SHIMMER_STYLE = {
  backgroundImage: `linear-gradient(90deg, ${COLORS.SHIMMER_LIGHT} 25%, ${COLORS.SHIMMER_DARK} 50%, ${COLORS.SHIMMER_LIGHT} 75%)`,
  backgroundSize: "200% 100%",
  animation: "ellaShimmer 1.4s infinite",
  borderRadius: 5,
};

// Keyframes used across the flow. Inlined as a string so the root component
// can drop them into a single <style> tag.
export const KEYFRAMES = `
  @keyframes ellaP       { from { transform: scale(.4); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  @keyframes ellaShimmer { 0%   { background-position: 200% 0; } 100% { background-position: -200% 0; } }
`;

// Spring "pop" used on chip mount and checkmark appearance.
export const POP_ANIMATION = "ellaP .18s cubic-bezier(.34,1.56,.64,1)";
