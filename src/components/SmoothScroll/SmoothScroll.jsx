import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../utils/motion";

const SmoothScroll = () => {
  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) return;

    const html = document.documentElement;
    const prevScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    const lenis = new Lenis({
      lerp: 0.055,
      smoothWheel: true,
      wheelMultiplier: 0.78,
      touchMultiplier: 1.25,
      syncTouch: true,
      syncTouchLerp: 0.07,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Keep Lenis & ScrollTrigger synced when intro unlocks body overflow or content resizes
    const ro = new ResizeObserver(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
    ro.observe(document.body);

    return () => {
      ro.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, []);

  return null;
};

export default SmoothScroll;
