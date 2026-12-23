import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../utils/motion";
import "./ElectricBorder.css";

const ElectricBorder = ({
  children,
  color = "#C8F135",
  borderRadius = 20,
  className = "",
  speed = 1,
}) => {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const pad = 18;
    let width = 0;
    let height = 0;
    let rafId = null;
    let time = 0;

    const resize = () => {
      const w = wrapper.offsetWidth || wrapper.clientWidth;
      const h = wrapper.offsetHeight || wrapper.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = w + pad * 2;
      height = h + pad * 2;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getRoundedRectPoints = (x, y, w, h, r, step = 10) => {
      const pts = [];
      const radius = Math.min(r, w / 2, h / 2);

      // Top edge
      for (let px = x + radius; px <= x + w - radius; px += step) {
        pts.push({ x: px, y, nx: 0, ny: -1 });
      }
      // Top-right corner
      for (let a = -Math.PI / 2; a < 0; a += 0.25) {
        pts.push({
          x: x + w - radius + Math.cos(a) * radius,
          y: y + radius + Math.sin(a) * radius,
          nx: Math.cos(a),
          ny: Math.sin(a),
        });
      }
      // Right edge
      for (let py = y + radius; py <= y + h - radius; py += step) {
        pts.push({ x: x + w, y: py, nx: 1, ny: 0 });
      }
      // Bottom-right corner
      for (let a = 0; a < Math.PI / 2; a += 0.25) {
        pts.push({
          x: x + w - radius + Math.cos(a) * radius,
          y: y + h - radius + Math.sin(a) * radius,
          nx: Math.cos(a),
          ny: Math.sin(a),
        });
      }
      // Bottom edge
      for (let px = x + w - radius; px >= x + radius; px -= step) {
        pts.push({ x: px, y: y + h, nx: 0, ny: 1 });
      }
      // Bottom-left corner
      for (let a = Math.PI / 2; a < Math.PI; a += 0.25) {
        pts.push({
          x: x + radius + Math.cos(a) * radius,
          y: y + h - radius + Math.sin(a) * radius,
          nx: Math.cos(a),
          ny: Math.sin(a),
        });
      }
      // Left edge
      for (let py = y + h - radius; py >= y + radius; py -= step) {
        pts.push({ x, y: py, nx: -1, ny: 0 });
      }
      // Top-left corner
      for (let a = Math.PI; a < Math.PI * 1.5; a += 0.25) {
        pts.push({
          x: x + radius + Math.cos(a) * radius,
          y: y + radius + Math.sin(a) * radius,
          nx: Math.cos(a),
          ny: Math.sin(a),
        });
      }

      return pts;
    };

    const noise = (idx, t, seed) => {
      return (
        Math.sin(idx * 0.45 + t * 5.2 + seed) * 0.55 +
        Math.sin(idx * 1.15 - t * 8.4 + seed * 1.7) * 0.3 +
        Math.cos(idx * 2.3 + t * 12.1 + seed * 0.6) * 0.15
      );
    };

    const drawArc = (pts, t, seed, amplitude, lineWidth, alpha, blur) => {
      if (!pts.length) return;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < pts.length; i += 1) {
        const p = pts[i];
        const n = reduced ? 0 : noise(i, t, seed);
        // Occasional sharp electric spike
        const spike =
          !reduced && Math.sin(i * 0.18 + t * 3.1 + seed) > 0.92 ? 2.1 : 1;
        const offset = n * amplitude * spike;
        const px = p.x + p.nx * offset;
        const py = p.y + p.ny * offset;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = lineWidth;
      ctx.shadowColor = color;
      ctx.shadowBlur = blur;
      ctx.stroke();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const innerW = width - pad * 2;
      const innerH = height - pad * 2;
      if (innerW > 0 && innerH > 0) {
        const pts = getRoundedRectPoints(pad, pad, innerW, innerH, borderRadius);
        // Outer soft glow arc
        drawArc(pts, time, 1.3, 4.5, 2.4, 0.35, 16);
        // Secondary crackling arc
        drawArc(pts, time, 4.7, 3.8, 1.4, 0.65, 8);
        // Core bright arc
        drawArc(pts, time, 8.2, 2.2, 1.0, 0.95, 4);
      }

      if (!reduced) {
        time += 0.018 * speed;
        rafId = requestAnimationFrame(render);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrapper);

    render();

    return () => {
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [color, borderRadius, speed]);

  return (
    <div ref={wrapperRef} className={`electric-border-wrap ${className}`}>
      <canvas
        ref={canvasRef}
        className="electric-border-canvas"
        aria-hidden="true"
      />
      <div className="electric-border-content">{children}</div>
    </div>
  );
};

export default ElectricBorder;
