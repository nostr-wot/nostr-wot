/** Coordinates describe one side of the web. The opposite side is reflected. */
const pattern = [
  [14, 23], [19, 76], [8, 52], // people, then the signer
  [3, 14], [25, 9], [38, 6], [0, 35], [20, 42],
  [-4, 63], [4, 83], [28, 92], [41, 86], [11, 100],
  [32, -8], [-2, 99], [33, 110], [8, -5], [11, 65],
] as const;

export const edges = [
  [0, 3], [0, 4], [0, 6], [0, 7], [0, 2], [1, 7], [1, 9], [1, 10],
  [1, 12], [1, 17], [2, 6], [2, 7], [2, 8], [2, 17], [3, 6], [3, 16],
  [4, 5], [4, 13], [4, 16], [5, 13], [6, 8], [7, 17], [8, 9], [8, 17],
  [9, 12], [9, 14], [9, 17], [10, 11], [10, 12], [10, 15], [11, 15],
] as const;

export type Stage = "home" | "demo" | "hub" | "sides" | "chapter";
export type Point = { x: number; y: number; radius: number };
export type Frame = { left: number; top: number; width: number; height: number };
export const clamp = (n: number) => Math.max(0, Math.min(n, 1));
export const mix = (a: number, b: number, amount: number) => a + (b - a) * amount;

export function positions(stage: Stage, frame: Frame, right: boolean): Point[] {
  const { width, height, top, left } = frame;
  const mobile = width < 832;
  return pattern.map(([px, py], i) => {
    const x = px / 100;
    const y = py / 100;
    const portrait = i < 2;
    const size = [46, 36, 27, 6, 9, 4, 8, 6, 5, 11, 7, 4, 5, 5, 6, 8, 5, 5][i];
    const fromEdge = (dx: number) => left + (right ? width - dx : dx);
    if (stage === "chapter") {
      // Small signals only. Each introduction has its own foreground drawing.
      return { x: fromEdge((x - .04) * width), y: top + y * height, radius: Math.min(5, size * .48) };
    }
    if (stage === "hub") {
      // The center is occupied by the brand mark.
      const scale = width / 500;
      return {
        x: fromEdge(width * (0.05 + (i === 2 ? .04 : x))),
        y: top + height * (0.1 + 0.8 * y + (right ? Math.cos(i * 2) * 0.04 : 0)),
        radius: size * scale * .72,
      };
    }
    if (stage === "demo") {
      // Withdraw behind the sample note, leaving a web around its edges.
      const offset = right ? .01 : .15;
      return { x: fromEdge((x - offset) * width), y: top + y * height, radius: i < 3 ? 5 : size * .7 };
    }
    if (stage === "sides") {
      const gutter = (width - 1104) / 2;
      return {
        x: fromEdge((x + .04) * gutter * 2.25),
        y: top + height * y,
        radius: size * Math.min(.72, gutter / 290),
      };
    }
    if (mobile) {
      // Rotate the two networks into the clear space above and below the copy.
      return {
        x: left + width * (right ? 1 - y : y),
        y: top + (right ? height - 81 - x * 175 : 34 + x * 200),
        radius: size * Math.min(.74, width / 650),
      };
    }
    const offset = right ? [3, -5, -6][i] ?? Math.sin(i) * 3 : 0;
    return {
      x: fromEdge(x * width + (right ? [width * .033, -width * .05, width * .015][i] || 0 : 0)),
      y: top + (y + offset / 100) * height,
      radius: size * Math.min(1.12, width / 1440) * (portrait && right ? .94 : 1),
    };
  });
}

/** Keep the signals in the margins after the illustration scrolls away. */
export function marginPositions(width: number, height: number, right: boolean): Point[] {
  const gutter = Math.min(210, Math.max(13, (width - 1200) / 2));
  return pattern.map(([px, py], i) => {
    const inset = (px + 4) / 45 * gutter;
    return {
      x: right ? width - inset : inset,
      y: (py + (right ? Math.sin(i) * 4 : 0)) / 100 * height,
      radius: Math.min(1, gutter / 60) * (i % 3 === 0 ? 5 : 3),
    };
  });
}

export type Anchor = { name: Stage; top: number; height: number; layout: Point[][] };

/** Interpolate in document coordinates so reversing a scroll reverses the journey. */
export function sceneAt(anchors: Anchor[], center: number, animate: boolean) {
  const nextIndex = anchors.findIndex(anchor => anchor.top + anchor.height > center);
  const current = nextIndex < 0 ? anchors.at(-1) : anchors[nextIndex];
  if (!current) return;
  if (!animate) return { from: current, to: current, progress: 0 };

  for (let i = 1; i < anchors.length; i++) {
    const from = anchors[i - 1], to = anchors[i];
    const boundary = from.top + from.height;
    const start = boundary - Math.min(220, from.height * .32);
    const end = Math.min(to.top + to.height * .3, boundary + 260);
    if (center >= start && center <= end) {
      const t = clamp((center - start) / (end - start));
      return { from, to, progress: t * t * (3 - 2 * t) };
    }
  }
  return { from: current, to: current, progress: 0 };
}
