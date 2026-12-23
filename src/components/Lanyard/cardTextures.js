let cachedSkillsUrl = null;

/**
 * Generates a high-resolution card face texture matching the Hero skills card.
 */
export function getSkillsCardImage({
  status = "QUALITY ATTRACTS QUALITY",
  monogram = "YS",
  stackNodes = [],
} = {}) {
  if (cachedSkillsUrl) return cachedSkillsUrl;
  if (typeof document === "undefined") return undefined;

  const w = 1600;
  const h = 2250;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return undefined;

  // Base dark gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#15151a");
  bg.addColorStop(1, "#09090c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top-left lime radial glow
  const glow = ctx.createRadialGradient(260, 320, 10, 260, 320, 740);
  glow.addColorStop(0, "rgba(200, 241, 53, 0.14)");
  glow.addColorStop(1, "rgba(200, 241, 53, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural grid
  ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
  ctx.lineWidth = 2;
  for (let x = 100; x < w; x += 100) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 100; y < h; y += 100) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const pad = 92;
  const headerY = 265;

  // Status pill
  ctx.font = "700 34px 'Space Grotesk', Inter, system-ui, sans-serif";
  const statusText = status.toUpperCase();
  const textW = ctx.measureText(statusText).width;
  const pillW = textW + 112;
  const pillH = 82;

  ctx.fillStyle = "rgba(200, 241, 53, 0.14)";
  ctx.strokeStyle = "rgba(200, 241, 53, 0.65)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(pad, headerY, pillW, pillH, 999);
  ctx.fill();
  ctx.stroke();

  // Live dot
  ctx.fillStyle = "#C8F135";
  ctx.beginPath();
  ctx.arc(pad + 42, headerY + pillH / 2, 11, 0, Math.PI * 2);
  ctx.fill();

  // Status text
  ctx.fillStyle = "#DCFF5E";
  ctx.textBaseline = "middle";
  ctx.fillText(statusText, pad + 72, headerY + pillH / 2 + 2);

  // SYS // 01 code
  ctx.fillStyle = "#9A9AA6";
  ctx.font = "600 34px 'Space Grotesk', Inter, system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("SYS // 01", w - pad, headerY + pillH / 2 + 2);
  ctx.textAlign = "left";

  // Monogram stage box
  const stageY = 415;
  const stageH = 665;
  ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(pad, stageY, w - pad * 2, stageH, 44);
  ctx.fill();
  ctx.stroke();

  const cx = w / 2;
  const cy = stageY + stageH / 2;

  // Outer dashed ring
  ctx.save();
  ctx.strokeStyle = "rgba(200, 241, 53, 0.45)";
  ctx.lineWidth = 3.5;
  ctx.setLineDash([12, 14]);
  ctx.beginPath();
  ctx.arc(cx, cy, 240, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Inner solid ring
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 175, 0, Math.PI * 2);
  ctx.stroke();

  // Monogram
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 210px 'Space Grotesk', Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(monogram, cx, cy + 10);
  ctx.textAlign = "left";

  // Stack nodes 2x2 grid
  const gridY = 1165;
  const gap = 38;
  const cardW = (w - pad * 2 - gap) / 2;
  const cardH = 405;

  stackNodes.slice(0, 4).forEach((node, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = pad + col * (cardW + gap);
    const y = gridY + row * (cardH + gap);

    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 36);
    ctx.fill();
    ctx.stroke();

    // Accent corner bar
    ctx.fillStyle = "#C8F135";
    ctx.beginPath();
    ctx.roundRect(x + 48, y + 56, 60, 7, 3.5);
    ctx.fill();

    // Layer label
    ctx.fillStyle = "#B4B4BE";
    ctx.font = "600 35px 'Space Grotesk', Inter, system-ui, sans-serif";
    ctx.textBaseline = "top";
    ctx.fillText(node.layer.toUpperCase(), x + 48, y + 104);

    // Skill value
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 54px 'Space Grotesk', Inter, system-ui, sans-serif";
    ctx.fillText(node.label, x + 48, y + 188);
  });

  cachedSkillsUrl = canvas.toDataURL("image/png");
  return cachedSkillsUrl;
}
