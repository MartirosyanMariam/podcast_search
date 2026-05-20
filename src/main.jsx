import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import EllaPodcastOnboarding from "./PodcastOnboarding/index.jsx";

function App() {
  return (
    <EllaPodcastOnboarding
      onComplete={(episodes, podcasts) => {
        // eslint-disable-next-line no-console
        console.log("✅ onComplete", { episodes, podcasts });
        alert(`Done! ${episodes.length} episodes from ${podcasts.length} podcasts.`);
      }}
      onSkip={() => {
        // eslint-disable-next-line no-console
        console.log("→ onSkip");
      }}
      onBack={() => {
        // eslint-disable-next-line no-console
        console.log("← onBack");
      }}
    />
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
