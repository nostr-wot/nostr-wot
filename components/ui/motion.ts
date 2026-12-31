const pauseKey = "nostr-wot:pause-network";

export function isMotionPaused() {
  return document.documentElement.dataset.motion === "paused";
}

export function setMotionPaused(paused: boolean) {
  if (paused) document.documentElement.dataset.motion = "paused";
  else delete document.documentElement.dataset.motion;
  try { localStorage.setItem(pauseKey, paused ? "1" : "0"); } catch { /* This visit only. */ }
}

export function subscribeToPause(listener: () => void) {
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => observer.disconnect();
}

export function motionAllowed() {
  return !isMotionPaused() && !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Cancel live effects immediately on pause or a system preference change. */
export function onMotionChange(cancel: () => void) {
  const system = matchMedia("(prefers-reduced-motion: reduce)");
  const unsubscribe = subscribeToPause(cancel);
  system.addEventListener("change", cancel);
  return () => {
    unsubscribe();
    system.removeEventListener("change", cancel);
  };
}

/** A keyboard user entering a transitioning panel should see its resting state. */
export function playGroup(animations: Animation[], panel: HTMLElement) {
  if (!animations.length) return;
  const unsubscribe = onMotionChange(stop);
  function stop() {
    unsubscribe();
    panel.removeEventListener("focusin", onFocus);
    for (const animation of animations) animation.cancel();
  }
  function onFocus(event: FocusEvent) {
    if (event.target !== panel) stop();
  }
  panel.addEventListener("focusin", onFocus);
  animations[animations.length - 1].onfinish = stop;
  return stop;
}
