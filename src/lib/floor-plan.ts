import { lerp, seg } from "./math";

type Line = [number, number, number, number];
type Tag = [text: string, x: number, y: number, circled: boolean];

/** A 12 x 8 m floor plan as line segments in metres, centred on 0,0. */
function build() {
  const walls: Line[] = [], grid: Line[] = [], tags: Tag[] = [];
  const push = (...l: Line) => walls.push(l);
  const dash = (...l: Line) => grid.push(l);
  const wall = (x0: number, y0: number, x1: number, y1: number) => {
    const w = 0.12;
    if (y0 === y1) { push(x0, y0 - w, x1, y0 - w); push(x1, y0 + w, x0, y0 + w); }
    else { push(x0 - w, y0, x0 - w, y1); push(x0 + w, y1, x0 + w, y0); }
  };
  const openings: [number, [number, number][]][] = [[4, [[-5.3, -2.7], [-0.7, 0.7], [2.7, 5.3]]], [-4, [[-4, -2], [2, 4]]]];
  for (const [y, gaps] of openings) {
    let u = -6;
    for (const [a, b] of gaps) { wall(u, y, a, y); push(a, y, b, y); u = b; }
    wall(u, y, 6, y);
  }
  for (const x of [-6, 6]) {
    let u = -4;
    for (const [a, b] of [[-3, -1], [1, 3]]) { wall(x, u, x, a); push(x, a, x, b); u = b; }
    wall(x, u, x, 4);
  }
  wall(-2, -4, -2, -0.9); wall(2, -4, 2, -0.9); wall(-6, 0, -3, 0); wall(3, 0, 6, 0);

  const arc = (cx: number, cy: number, r: number, from: number, to: number) => {
    for (let i = 0; i < 12; i++) {
      const a = lerp(from, to, i / 12), b = lerp(from, to, (i + 1) / 12);
      push(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cx + Math.cos(b) * r, cy + Math.sin(b) * r);
    }
  };
  arc(-0.7, 4, 1.4, 0, -Math.PI / 2); push(-0.7, 4, -0.7, 2.6);
  arc(-2, -0.9, 0.9, Math.PI / 2, Math.PI); arc(2, -0.9, 0.9, Math.PI / 2, 0);

  const rect = (x: number, y: number, w: number, d: number) => {
    const [l, r, t, b] = [x - w / 2, x + w / 2, y - d / 2, y + d / 2];
    push(l, t, r, t); push(r, t, r, b); push(r, b, l, b); push(l, b, l, t);
  };
  for (const x of [-4.2, 4.2]) { rect(x, -2.3, 1.9, 2.2); rect(x - 0.45, -3.05, 0.7, 0.45); rect(x + 0.45, -3.05, 0.7, 0.45); }
  rect(-4.2, 1, 2.6, 0.8); rect(-4, 2.4, 1.2, 0.7); rect(4.1, 2, 1.6, 0.9); rect(0, -3.5, 3.2, 0.6);
  for (let i = 0; i < 4; i++) push(-1.7, 6.6 - i * 0.35, 1.7, 6.6 - i * 0.35);

  for (const x of [-6, -2, 2, 6]) for (let y = -6.6; y < 7.4; y += 0.7) dash(x, y, x, y + 0.42);
  for (const y of [-4, 0, 4]) for (let x = -8.6; x < 8.4; x += 0.7) dash(x, y, x + 0.42, y);
  dash(-6, -5.8, 6, -5.8); for (const x of [-6, -2, 2, 6]) dash(x - 0.16, -5.64, x + 0.16, -5.96);
  dash(8, -4, 8, 4); for (const y of [-4, 0, 4]) dash(7.84, y + 0.16, 8.16, y - 0.16);

  ["A", "B", "C", "D"].forEach((t, i) => tags.push([t, -6 + i * 4, -7.3, true]));
  ["1", "2", "3"].forEach((t, i) => tags.push([t, -9.3, -4 + i * 4, true]));
  for (const x of [-4, 0, 4]) tags.push(["4.0", x, -6.25, false]);
  for (const y of [-2, 2]) tags.push(["4.0", 8.7, y, false]);
  return { walls, grid, tags };
}

const plan = build();

/** Draws the plan up to `t` (0 = blank paper, 1 = complete). */
export function drawPlan(canvas: HTMLCanvasElement, t: number, phone: boolean, mono: string) {
  const g = canvas.getContext("2d");
  if (!g) return;
  const d = Math.min(devicePixelRatio, 2), w = canvas.clientWidth, h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
  g.setTransform(d, 0, 0, d, 0, 0);
  g.clearRect(0, 0, w, h);
  const k = phone ? w / 21 : Math.min((w * 0.5) / 19, (h * 0.74) / 15), ox = w * (phone ? 0.51 : 0.7), oy = h * (phone ? 0.6 : 0.5);
  const stroke = (lines: Line[], u: number, colour: string, width: number) => {
    g.strokeStyle = colour; g.lineWidth = width; g.beginPath();
    for (const [a, b, c, e] of lines.slice(0, Math.floor(lines.length * u))) { g.moveTo(ox + a * k, oy + b * k); g.lineTo(ox + c * k, oy + e * k); }
    g.stroke();
  };
  stroke(plan.grid, seg(t, 0, 0.5), "rgba(201,45,37,.6)", 1);
  stroke(plan.walls, seg(t, 0.12, 1), "#1b2a41", 1.4);
  g.fillStyle = g.strokeStyle = "#c92d25"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 1.2; g.font = `${k * 0.5}px ${mono}`;
  plan.tags.forEach(([text, x, y, circled], i) => {
    g.globalAlpha = seg(t, 0.3 + i * 0.03, 0.5 + i * 0.03);
    if (circled) { g.beginPath(); g.arc(ox + x * k, oy + y * k, k * 0.5, 0, Math.PI * 2); g.stroke(); }
    g.fillText(text, ox + x * k, oy + y * k + 1);
  });
  g.globalAlpha = 1;
}
