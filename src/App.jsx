import { useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import SplashCursor from "./components/SplashCursor/SplashCursor";
import SmoothScroll from "./components/SmoothScroll/SmoothScroll";
import LanyardIntro from "./components/Lanyard/LanyardIntro";
import { ScrollTrigger } from "./utils/motion";

function Layout() {
  const [phase, setPhase] = useState("intro"); // intro | revealing | done
  const [origin, setOrigin] = useState({ xPct: 50, yPct: 55 });

  const handleRevealStart = useCallback((cardOrigin) => {
    if (cardOrigin) setOrigin(cardOrigin);
    // Double RAF ensures the transform-origin is committed before transitioning to scale(1)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase("revealing");
      });
    });
  }, []);

  const handleComplete = useCallback(() => {
    setPhase("done");
  }, []);

  useEffect(() => {
    if (phase === "done") {
      // Refresh ScrollTrigger after transform & overflow locks are cleared
      requestAnimationFrame(() => {
        ScrollTrigger.refresh(true);
      });
    }
  }, [phase]);

  const wrapperClass =
    phase === "intro"
      ? "site-reveal-wrapper site-reveal-wrapper--hidden"
      : phase === "revealing"
      ? "site-reveal-wrapper site-reveal-wrapper--entering"
      : "site-reveal-wrapper";

  const wrapperStyle =
    phase === "done"
      ? undefined
      : { transformOrigin: `${origin.xPct}% ${origin.yPct}%` };

  return (
    <>
      {phase !== "done" && (
        <LanyardIntro
          onRevealStart={handleRevealStart}
          onComplete={handleComplete}
        />
      )}
      <div className={wrapperClass} style={wrapperStyle}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
        <ScrollProgress />
        <SplashCursor />
        <Navbar />
        <Outlet context={{ introDone: phase === "done" }} />
        <Footer />
      </div>
    </>
  );
}

export default Layout;
