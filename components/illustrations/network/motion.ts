import { clamp, marginPositions, mix, positions, sceneAt, type Anchor, type Point, type Stage } from "./layout";
import { drawWeb, connectSides } from "./draw";

/** One timeline for the whole layout. Re-measure anchors only when layout changes. */
export function startNetwork(sky: HTMLElement, control: HTMLButtonElement, paused: boolean) {
  const canvas = sky.querySelector("canvas")!;
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const frame = sky.parentElement!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const faces = Array.from(sky.querySelectorAll("div"));
  const sides = [faces.slice(0, 3), faces.slice(3)];
  let width = 0, height = 0;
  let colors = { thread: "", pulse: "" };
  let stages: Anchor[] = [];
  let points: Point[][] = [];
  let margins: Point[][] = [];
  let art: HTMLElement | null = null;
  let time = 0, last = 0, request = 0, lastScroll = -1;
  let opacity = 0;
  let pointer: { x: number; y: number } | null = null;
  let highlight = -1;
  let burst = 0;
  const activity = [0, 0];

  function schedule() {
    if (!request && !document.hidden && (stages.length || opacity > 0)) request = requestAnimationFrame(paint);
  }

  function measure() {
    width = sky.clientWidth;
    height = sky.clientHeight;
    stages = Array.from(document.querySelectorAll<HTMLElement>("main [data-network]")).flatMap(el => {
      const name = el.dataset.network as Stage;
      const rect = el.getBoundingClientRect();
      if (!rect.width || (name === "sides" && width < 1280)) return [];
      const top = rect.top + scrollY;
      const frame = { top, left: rect.left, width: rect.width, height: rect.height };
      return [{ name, top, height: rect.height, layout: [positions(name, frame, false), positions(name, frame, true)] }];
    });
    art = frame.querySelector(".chapter-art");
    margins = [marginPositions(width, height, false), marginPositions(width, height, true)];
    if (stages.length) {
      const scale = Math.min(devicePixelRatio, 2);
      if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
      }
      const style = getComputedStyle(sky);
      colors = { thread: style.getPropertyValue("--thread"), pulse: style.getPropertyValue("--pulse") };
    }
    schedule();
  }

  function paint(now: number) {
    request = 0;
    const animate = !paused && !motion.matches;
    // Limit idle canvas redraws on high refresh displays, never throttle a scroll.
    if (animate && lastScroll === scrollY && now - last < 1000 / 32) {
      schedule();
      return;
    }
    lastScroll = scrollY;
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    if (animate) time += dt;

    const y = scrollY;
    const center = y + Math.min(height * .48, 550);
    const scene = sceneAt(stages, center, animate);
    const stage = scene && (scene.progress < .5 ? scene.from : scene.to);
    const distance = stage ? Math.max(0, y - stage.top - stage.height, stage.top - y - height) : Infinity;
    const chapter = stage?.name === "chapter";
    const lastHomeSection = stages[0]?.name === "home" && stage === stages.at(-1) && stage?.name !== "home";
    const visible = stage && (distance < 60 || chapter || lastHomeSection);
    const offscreen = distance >= 60 || document.hidden;
    if (frame.hasAttribute("data-network-idle") !== offscreen) frame.toggleAttribute("data-network-idle", offscreen);
    const ease = animate && points.length ? 1 - Math.exp(-dt * 8) : 1;
    opacity = mix(opacity, visible ? 1 : 0, ease);
    if (opacity < .005 && !visible) {
      sky.style.opacity = "0";
      control.hidden = true;
      points = [];
      return;
    }
    sky.style.opacity = String(opacity);
    control.hidden = !visible;
    if (!stage || !scene) {
      schedule();
      return;
    }

    const { from, to, progress } = scene;
    const home = stage.name === "home";
    const hub = stage.name === "hub";
    if (sky.dataset.stage !== stage.name) sky.dataset.stage = stage.name;
    if (!points.length) points = stage.layout.map(side => side.map(p => ({ ...p })));
    const hasFaces = (name: Stage) => name === "chapter" || name === "demo" ? 0 : 1;
    // Retreat to the margins beyond the illustration or last home section.
    // On phones, take the same detour around the copy above the demo.
    const crossover = Math.sin(progress * Math.PI);
    const travel = chapter || lastHomeSection ? clamp((y + 64 - stage.top) / Math.max(stage.height, 160)) : 0;
    const edge = animate
      ? Math.max(travel ** 2 * (3 - 2 * travel), width < 832 ? crossover : 0)
      : Math.round(travel);
    const people = mix(hasFaces(from.name), hasFaces(to.name), progress) * clamp(1 - edge * 3);
    const contrast = mix(chapter ? .42 : 1 - .82 * crossover, width < 1280 ? .20 : .54, edge);
    canvas.style.opacity = String(contrast * (1 - .76 * Math.sin(edge * Math.PI)));
    burst = animate ? Math.max(0, burst - dt * 1.6) : 0;
    const drift = stage.name === "home" && width >= 832 ? 1 : .38;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    const note = stages.find(anchor => anchor.name === "demo");
    if (note && !edge && (width >= 768 || stage.name === "demo")) {
      // Keep the caption column clear even midway through a fast scroll.
      ctx.beginPath();
      ctx.rect(0, 0, width, height);
      if (width >= 768) ctx.rect(width / 2, note.top - y - 12, width / 2, note.height + 24);
      else ctx.rect(0, 0, width, Math.max(0, note.top - y - 8));
      ctx.clip("evenodd");
    }
    const moving = points.map((side, index) => {
      const first = side[0];
      const near = pointer && Math.hypot(first.x - pointer.x, first.y - y - pointer.y) < first.radius * 1.8;
      activity[index] = mix(activity[index], animate && (index === highlight || near) ? 1 : burst, ease);
      return side.map((p, i) => {
        const a = from.layout[index][i], b = to.layout[index][i];
        p.x = mix(p.x, mix(a.x, b.x, progress), ease);
        p.y = mix(p.y, mix(a.y, b.y, progress), ease);
        p.radius = mix(p.radius, mix(a.radius, b.radius, progress), ease);
        const phase = time * .72 + i * 2.3 + index;
        let x = p.x + drift * Math.cos(phase) * 9;
        let top = p.y - y + drift * Math.sin(phase * .78) * 12;
        if (animate && pointer) {
          const dx = pointer.x - x, dy = pointer.y - top;
          const pull = .18 * clamp(1 - Math.hypot(dx, dy) / 265);
          x += dx * pull;
          top += dy * pull;
        }
        if (edge) {
          const target = margins[index][i];
          const phaseY = Math.sin(phase + (animate ? y / 290 : 0));
          return {
            x: mix(x, target.x + Math.cos(phase) * 3, edge),
            y: mix(top, target.y + phaseY * 16, edge),
            radius: mix(p.radius, target.radius, edge),
          };
        }
        return { x, y: top, radius: p.radius };
      });
    });
    moving.forEach((side, index) => {
      const destination = stage.layout[index][0];
      const distance = Math.hypot(points[index][0].x - destination.x, points[index][0].y - destination.y);
      const settling = from !== to ? (index ? 1 - crossover : 1) : clamp(1 - distance / 360);
      drawWeb(ctx, side, sides[index], time + index * .8, colors, activity[index], people * settling);
    });
    if ((hub && !edge) || (home && width >= 832)) connectSides(ctx, moving, hub, time, colors);
    ctx.restore();
    if (animate) schedule();
  }

  function interact(event: Event) {
    if (!(event.target instanceof Element) || paused || motion.matches || !opacity) return;
    const action = event.target.closest<HTMLElement>("[data-signer]")?.dataset.signer;
    highlight = action === "browser" ? 0 : action === "android" ? 1 : -1;
    if (event instanceof PointerEvent && event.pointerType !== "touch") {
      pointer = { x: event.clientX, y: event.clientY };
      if (art && !frame.hasAttribute("data-network-idle")) {
        art.style.setProperty("--look-x", (pointer.x / width - .5) * 20 + "px");
        art.style.setProperty("--look-y", (pointer.y / height - .5) * 16 + "px");
      }
    }
  }
  function clear() {
    pointer = null;
    highlight = -1;
    art?.style.removeProperty("--look-x");
    art?.style.removeProperty("--look-y");
  }
  function visibility() {
    if (document.hidden) {
      cancelAnimationFrame(request);
      request = 0;
    } else schedule();
  }

  const resize = new ResizeObserver(measure);
  const theme = new MutationObserver(measure);
  resize.observe(sky);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  const page = document.querySelector(".page-transition");
  if (page) resize.observe(page);
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  window.addEventListener("scroll", schedule, options);
  window.addEventListener("pointermove", interact, options);
  window.addEventListener("focusin", interact, options);
  window.addEventListener("click", event => {
    if (event.target instanceof Element && event.target.closest("main button, main a, [data-signer]")) burst = 1;
  }, options);
  document.addEventListener("pointerleave", clear, options);
  document.addEventListener("visibilitychange", visibility, options);
  motion.addEventListener("change", schedule, options);
  return {
    navigate() {
      clear();
      if (points.length) burst = 1;
      measure();
    },
    pause(value: boolean) { paused = value; schedule(); },
    destroy() {
      delete frame.dataset.networkIdle;
      events.abort();
      resize.disconnect();
      theme.disconnect();
      cancelAnimationFrame(request);
    },
  };
}
