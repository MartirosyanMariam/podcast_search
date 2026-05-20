import { useState, useCallback, useEffect, useRef } from "react";
import { COLORS, FONT_STACK, KEYFRAMES } from "./styles.js";
import { fetchEpisodes } from "./api.js";

import TopBar from "./components/TopBar.jsx";
import Step1 from "./steps/Step1.jsx";
import Step2 from "./steps/Step2.jsx";
import Step3 from "./steps/Step3.jsx";
import Step4 from "./steps/Step4.jsx";

/**
 * Ella — Podcast Onboarding (step 4 of 7 in Ella's onboarding flow).
 *
 * @param {import("./types.js").OnboardingProps} props
 */
export default function EllaPodcastOnboarding({
  onComplete,
  onSkip,
  onBack,
  currentStep = 3,
  totalSteps = 7,
} = {}) {
  // Wizard state
  const [step, setStep] = useState(1);
  const [selPods, setSelPods] = useState([]);
  const [selEpIds, setSelEpIds] = useState(() => new Set());
  const [validErr, setValidErr] = useState(false);

  // Episode cache lives at the root so going back to Step 1 and forward again
  // does not re-hit the Claude API.
  const [episodes, setEpisodes] = useState([]);
  const [epLoading, setEpLoading] = useState(false);
  const [epLoadedForIds, setEpLoadedForIds] = useState("");

  // For a11y: move focus to the screen heading on step change.
  const headingRef = useRef(null);
  useEffect(() => {
    headingRef.current?.focus?.();
  }, [step]);

  // Mutators
  const addPod = useCallback(
    (p) => setSelPods((prev) => (prev.find((s) => s.id === p.id) ? prev : [...prev, p])),
    []
  );
  const removePod = useCallback(
    (id) => {
      setSelPods((prev) => prev.filter((p) => p.id !== id));
      // Also drop any selected episodes that belonged to the removed podcast.
      setSelEpIds((prev) => {
        const next = new Set(prev);
        episodes.forEach((e) => {
          if (e.podcastId === id) next.delete(e.id);
        });
        return next;
      });
    },
    [episodes]
  );
  const toggleEp = useCallback((id) => {
    setSelEpIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setValidErr(false);
  }, []);

  // Episode fetching — fires when entering Step 2 if the selection changed.
  useEffect(() => {
    if (step !== 2) return undefined;
    const key = selPods.map((p) => p.id).sort().join("|");
    if (key === epLoadedForIds) return undefined;

    let cancelled = false;
    setEpLoading(true);
    setEpisodes([]);
    fetchEpisodes(selPods)
      .then((eps) => {
        if (!cancelled) {
          setEpisodes(eps);
          setEpLoadedForIds(key);
        }
      })
      .catch(() => {
        if (!cancelled) setEpisodes([]);
      })
      .finally(() => {
        if (!cancelled) setEpLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [step, selPods, epLoadedForIds]);

  // Navigation handlers
  const handleCTA = () => {
    if (step === 1) {
      if (selPods.length > 0) setStep(2);
    } else if (step === 2) {
      if (selEpIds.size >= 2) {
        setValidErr(false);
        setStep(3);
      } else {
        setValidErr(true);
      }
    }
  };

  const handleBackFromStep2 = () => {
    // Keep episode cache but clear current selection; user is restarting that screen.
    setSelEpIds(new Set());
    setValidErr(false);
    setStep(1);
  };

  const handleBackFromStep1 = () => {
    onBack?.();
  };

  const handleSkip = () => {
    onSkip?.();
    setStep(4);
  };

  // Derived
  const ctaActive = step === 1 ? selPods.length > 0 : selEpIds.size >= 2;
  // Progress: step 1 sits at `currentStep`; step 2 is the next index in the
  // parent flow because it's a second visible screen of "Personalize".
  const stepIndexForBar = step === 1 ? currentStep : currentStep + 1;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        background: COLORS.GRAY_BG,
        fontFamily: FONT_STACK,
        colorScheme: "light",
        maxWidth: 430,
        margin: "0 auto",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {step <= 2 && (
        <TopBar
          onBack={step === 2 ? handleBackFromStep2 : (onBack ? handleBackFromStep1 : undefined)}
          stepIndex={stepIndexForBar}
          total={totalSteps}
        />
      )}

      {step === 1 && (
        <Step1
          selPods={selPods}
          onAdd={addPod}
          onRemove={removePod}
          headingRef={headingRef}
        />
      )}
      {step === 2 && (
        <Step2
          episodes={episodes}
          loading={epLoading}
          selEpIds={selEpIds}
          onToggle={toggleEp}
          showValidErr={validErr}
          headingRef={headingRef}
        />
      )}
      {step === 3 && <Step3 onDone={() => setStep(4)} />}
      {step === 4 && (
        <Step4
          selPods={selPods}
          selEpIds={selEpIds}
          episodes={episodes}
          onComplete={onComplete}
        />
      )}

      {step <= 2 && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "10px 14px 36px",
            background:
              "linear-gradient(to bottom, rgba(245,245,247,0) 0%, rgba(245,245,247,1) 28%)",
            pointerEvents: "none",
          }}
        >
          <button
            type="button"
            onClick={handleCTA}
            disabled={!ctaActive}
            style={{
              pointerEvents: "all",
              width: "100%",
              height: 48,
              background: COLORS.PURPLE,
              opacity: ctaActive ? 1 : 0.28,
              border: "none",
              borderRadius: 14,
              color: COLORS.WHITE,
              fontSize: 14,
              fontWeight: 600,
              cursor: ctaActive ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 5,
              transition: "opacity .25s",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {step === 1 ? "See episodes →" : "Build my library →"}
          </button>
          {step === 1 && (
            <button
              type="button"
              onClick={handleSkip}
              style={{
                pointerEvents: "all",
                background: "none",
                border: "none",
                width: "100%",
                marginTop: 8,
                cursor: "pointer",
                fontSize: 11,
                color: COLORS.TEXT_HINT,
                textAlign: "center",
              }}
            >
              Don't see yours? Skip this step →
            </button>
          )}
        </div>
      )}

      <style>{KEYFRAMES}</style>
    </div>
  );
}
