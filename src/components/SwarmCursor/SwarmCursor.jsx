import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../utils/motion";
import "./SwarmCursor.css";

const SwarmCursor = ({
  particleCount = 20,
  color = "#C8F135",
  maxRadius = 4.2,
  minRadius = 1.6,
  ease = 0.14,
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch || prefersReducedMotion()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: width / 2,
      y: height / 2,
      active: false,
    };

    const particles = Array.from({ length: particleCount }, (_, i) => {
      const ratio = i / particleCount;
      return {
        x: mouse.x,
        y: mouse.y,
        vx: 0,
        vy: 0,
        radius: maxRadius - ratio * (maxRadius - minRadius),
        alpha: 0.9 - ratio * 0.65,
        angleOffset: (i * Math.PI * 2) / particleCount,
        orbitRadius: 4 + (i % 5) * 4.5,
        speed: 0.02 + (i % 4) * 0.008,
        followEase: Math.max(0.05, ease - ratio * 0.06),
      };
    });

    let tick = 0;
    let rafId = null;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      if (mouse.active) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const leader = i === 0 ? mouse : particles[i - 1];

          const orbitX =
            Math.cos(tick * p.speed + p.angleOffset) * p.orbitRadius;
          const orbitY =
            Math.sin(tick * p.speed + p.angleOffset) * p.orbitRadius;

          const targetX = (i === 0 ? leader.x : leader.x + orbitX * 0.45);
          const targetY = (i === 0 ? leader.y : leader.y + orbitY * 0.45);

          p.vx += (targetX - p.x) * p.followEase;
          p.vy += (targetY - p.y) * p.followEase;
          p.vx *= 0.68;
          p.vy *= 0.68;

          p.x += p.vx;
          p.y += p.vy;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [particleCount, color, maxRadius, minRadius, ease]);

  return (
    <canvas
      ref={canvasRef}
      className="swarm-cursor-canvas"
      aria-hidden="true"
    />
  );
};

export default SwarmCursor;
