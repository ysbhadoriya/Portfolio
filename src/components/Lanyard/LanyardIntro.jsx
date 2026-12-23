import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lanyard from "./Lanyard";
import { getSkillsCardImage } from "./cardTextures";
import { assets } from "../../assets/assest";
import { personalInfo } from "../../data/personalInfo";
import "./LanyardIntro.css";

const HERO_STACK_NODES = [
  { label: "React.js / Next.js", layer: "UI Layer" },
  { label: "Node.js / Express", layer: "API Engine" },
  { label: "MongoDB / Redis", layer: "Data Store" },
  { label: "AWS / Docker", layer: "Cloud & Ops" },
];

const LanyardIntro = ({ onRevealStart, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [broken, setBroken] = useState(false);
  const [fading, setFading] = useState(false);
  const timersRef = useRef([]);

  const backImage = useMemo(
    () =>
      getSkillsCardImage({
        status: personalInfo.availability.status,
        monogram: personalInfo.shortName,
        stackNodes: HERO_STACK_NODES,
      }),
    []
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const handleBreak = useCallback(
    (origin) => {
      setBroken(true);
      setProgress(100);

      // Let the cut ribbon snap and the card fall naturally before expanding the website from the card
      const revealTimer = setTimeout(() => {
        setFading(true);
        onRevealStart?.(origin);
      }, 480);

      const doneTimer = setTimeout(() => {
        document.body.style.overflow = "";
        onComplete?.();
      }, 2100);

      timersRef.current.push(revealTimer, doneTimer);
    },
    [onRevealStart, onComplete]
  );

  const handleSkip = useCallback(() => {
    if (broken) return;
    setBroken(true);
    setFading(true);
    onRevealStart?.({ xPct: 50, yPct: 50 });
    const doneTimer = setTimeout(() => {
      document.body.style.overflow = "";
      onComplete?.();
    }, 650);
    timersRef.current.push(doneTimer);
  }, [broken, onRevealStart, onComplete]);

  return (
    <div
      className={`lanyard-intro ${fading ? "lanyard-intro--fading" : ""}`}
      role="dialog"
      aria-label="Interactive Portfolio Entry"
    >
      <div className="lanyard-intro-stage">
        <Lanyard
          frontImage={assets.profileImg}
          backImage={backImage}
          imageFit="cover"
          cardColor="#131316"
          orientation="portrait"
          finish="glossy"
          cornerRadius={0.32}
          size={0.54}
          anchor="center"
          strapLength={0.34}
          strapColor="#17171c"
          strapWidth={0.68}
          metal="silver"
          gravity={1}
          damping={0.48}
          elasticity={0.48}
          breeze={0.45}
          interactive={!broken}
          intro={true}
          onProgressChange={setProgress}
          onBreak={handleBreak}
        />

        <div
          className={`lanyard-intro-hud ${
            broken ? "lanyard-intro-hud--broken" : ""
          }`}
        >
          <div className="lanyard-intro-counter" aria-live="polite">
            <span
              className={`lanyard-intro-num ${
                progress > 0 ? "lanyard-intro-num--active" : ""
              }`}
            >
              {String(progress).padStart(2, "0")}
            </span>
            <span className="lanyard-intro-pct">%</span>
          </div>

          <div className="lanyard-intro-bar" aria-hidden="true">
            <div
              className="lanyard-intro-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="lanyard-intro-hint">
            {progress > 75
              ? "Almost there — keep pulling"
              : "Drag & pull card down to 100"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="lanyard-intro-skip"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
};

export default LanyardIntro;
