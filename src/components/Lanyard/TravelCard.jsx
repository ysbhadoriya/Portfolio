import { useEffect, useMemo, useRef } from "react";
import Lanyard from "./Lanyard";
import { getSkillsCardImage } from "./cardTextures";
import { assets } from "../../assets/assest";
import { personalInfo } from "../../data/personalInfo";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../utils/motion";

const HERO_STACK_NODES = [
  { label: "React.js / Next.js", layer: "UI Layer" },
  { label: "Node.js / Express", layer: "API Engine" },
  { label: "MongoDB / Redis", layer: "Data Store" },
  { label: "AWS / Docker", layer: "Cloud & Ops" },
];

const mix = (a, b, t) => a + (b - a) * t;
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const TravelCard = () => {
  const layerRef = useRef(null);
  const scrollMotionRef = useRef({ progress: 0 });
  const reduced = prefersReducedMotion();

  const skillsCardImg = useMemo(
    () =>
      getSkillsCardImage({
        status: personalInfo.availability.status,
        monogram: personalInfo.shortName,
        stackNodes: HERO_STACK_NODES,
      }),
    []
  );

  useEffect(() => {
    if (reduced) return;

    const layer = layerRef.current;
    if (!layer) return;

    let targetP = 0;
    let currentP = 0;
    let enterProgress = 0;

    // Hide static fallback portrait only while TravelCard is actively mounted
    const aboutImg = document.querySelector("#about-card-slot img");
    if (aboutImg) aboutImg.style.opacity = "0";

    const st = ScrollTrigger.create({
      trigger: "#home",
      start: "top top",
      endTrigger: "#about",
      end: "top 20%",
      onUpdate: (self) => {
        targetP = self.progress;
      },
    });
    ScrollTrigger.refresh();

    const tick = (_time, deltaTime) => {
      const heroSlot = document.getElementById("hero-card-slot");
      const aboutSlot = document.getElementById("about-card-slot");
      if (!heroSlot || !aboutSlot) return;

      const dt = Math.min(0.05, (deltaTime || 16.67) / 1000);
      if (enterProgress < 1) {
        enterProgress = Math.min(1, enterProgress + dt * 0.65);
      }

      // Lazy, silky-smooth interpolation across sections
      currentP += (targetP - currentP) * Math.min(1, dt * 3.2);
      if (Math.abs(targetP - currentP) < 0.0004) currentP = targetP;

      scrollMotionRef.current.progress = currentP;

      const startRect = heroSlot.getBoundingClientRect();
      const endRect = aboutSlot.getBoundingClientRect();
      const t = easeInOutCubic(currentP);

      const x = mix(startRect.left, endRect.left, t);
      const y = mix(startRect.top, endRect.top, t);
      const w = mix(startRect.width, endRect.width, t);
      const h = mix(startRect.height, endRect.height, t);

      const enterEase = 1 - Math.pow(1 - enterProgress, 4);
      const enterY = (1 - enterEase) * 140;

      // Hide when scrolled completely past the About section
      const offscreen = y + h < -120 || y > window.innerHeight + 200;

      layer.style.visibility = offscreen ? "hidden" : "visible";
      layer.style.opacity = String(enterEase);
      layer.style.width = `${w}px`;
      layer.style.height = `${h}px`;
      layer.style.transform = `translate3d(${x}px, ${y + enterY}px, 0)`;
    };

      // Smooth cursor-hover tilt on both front and back faces without blocking scroll/clicks
      const onPointerMove = (e) => {
        const rect = layer.getBoundingClientRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        if (!inside) {
          scrollMotionRef.current.tiltX = 0;
          scrollMotionRef.current.tiltY = 0;
          return;
        }
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        scrollMotionRef.current.tiltX = ny * -0.22;
        scrollMotionRef.current.tiltY = nx * 0.28;
      };

      const onPointerLeave = () => {
        scrollMotionRef.current.tiltX = 0;
        scrollMotionRef.current.tiltY = 0;
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);

      gsap.ticker.add(tick);

    return () => {
      if (aboutImg) aboutImg.style.opacity = "1";
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      gsap.ticker.remove(tick);
      st.kill();
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={layerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 40,
        pointerEvents: "none",
        willChange: "transform, width, height",
      }}
      aria-hidden="true"
    >
      <Lanyard
        frontImage={assets.profileImg}
        backImage={skillsCardImg}
        imageFit="cover"
        cardColor="#131316"
        orientation="portrait"
        finish="matte"
        cornerRadius={0.32}
        size={0.96}
        anchor="center"
        strapLength={0.04}
        strapColor="#17171c"
        strapWidth={0.62}
        metal="silver"
        gravity={1}
        damping={0.55}
        elasticity={0.45}
        breeze={0.35}
        interactive={false}
        intro={false}
        initialSide="back"
        fillContainer={true}
        externalMotionRef={scrollMotionRef}
      />
    </div>
  );
};

export default TravelCard;
