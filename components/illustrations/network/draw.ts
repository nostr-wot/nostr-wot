import { edges, mix, type Point } from "./layout";

type Palette = { thread: string; pulse: string };

function dot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, outline = false) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (outline) ctx.stroke();
  else ctx.fill();
}

/** Lines, signals and people all share the same moving endpoints. */
export function drawWeb(
  ctx: CanvasRenderingContext2D, points: Point[], faces: HTMLElement[], time: number,
  palette: Palette, activity: number, showPeople: number,
) {
  ctx.lineWidth = 1.15;
  ctx.strokeStyle = palette.thread;
  for (const [i, [from, to]] of edges.entries()) {
    const a = points[from];
    const b = points[to];
    const strength = from <= 2 ? .31 : .16;
    const active = from === 2 || to === 2 ? activity : 0;
    ctx.globalAlpha = strength + active * .48;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();

    const progress = (time * .25 + i * .412) % 1;
    if (i % 4 === 0 || active > .05) {
      ctx.globalAlpha = Math.sin(progress * Math.PI) * (i % 4 === 0 ? .8 : active);
      ctx.fillStyle = palette.pulse;
      dot(ctx, mix(a.x, b.x, progress), mix(a.y, b.y, progress), 2.8 + active);
    }
  }

  points.forEach(({ x, y, radius }, i) => {
    const pulse = (time * .28 + .53 * i) % 1;
    if (i < 3) {
      const face = faces[i];
      const size = radius * (1 + (i === 2 ? activity * .19 : 0));
      face.style.transform = `translate3d(${x - 50}px,${y - 50}px,0) scale(${size / 50})`;
      face.style.opacity = String(showPeople);
      const reaction = face.querySelector<SVGElement>("svg + svg");
      if (reaction) reaction.style.scale = String(1 + .07 * Math.cos(time * 2) + .32 * activity);
      ctx.globalAlpha = (.26 + activity * .45) * (1 - pulse) * showPeople;
      dot(ctx, x, y, size + pulse * 32, true);
      if (showPeople > .65) return;
    }
    ctx.fillStyle = i === 9 ? "#ff9668" : i === 4 ? "#2ab9a2" : palette.pulse;
    ctx.globalAlpha = i === 9 || i === 4 ? .8 : .38 + .18 * Math.sin(i + time);
    dot(ctx, x, y, Math.min(radius, 10));
    if (i % 3 === 0) {
      ctx.globalAlpha = .3 * (1 - pulse);
      dot(ctx, x, y, radius + pulse * 18, true);
    }
  });
}

/** Carry signals through the logo, or across the top and bottom of the headline. */
export function connectSides(
  ctx: CanvasRenderingContext2D, [left, right]: Point[][], hub: boolean, time: number, palette: Palette,
) {
  ctx.strokeStyle = palette.thread;
  ctx.fillStyle = palette.pulse;
  const center = { x: (left[7].x + right[7].x) / 2, y: (left[2].y + right[2].y) / 2 };
  for (const i of hub ? [0, 1, 7] : [5, 11]) {
    const a = left[i], b = right[i];
    const mid = hub ? center : { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + (i === 5 ? 25 : -19) };
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(mid.x, mid.y);
    ctx.lineTo(b.x, b.y);
    ctx.globalAlpha = hub ? .32 : .14;
    ctx.stroke();
    const progress = (time * .21 + i * .39) % 1;
    const [start, end] = progress < .5 ? [a, mid] : [mid, b];
    ctx.globalAlpha = .75 * Math.sin(progress * Math.PI);
    dot(ctx, mix(start.x, end.x, progress * 2 % 1), mix(start.y, end.y, progress * 2 % 1), 2.8);
  }
}
