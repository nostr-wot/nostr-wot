"use client";

import { motionAllowed, onMotionChange } from "./motion";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const transforms = {
  "fade-up": "translateY(30px)",
  "fade-down": "translateY(-30px)",
  "fade-left": "translateX(-30px)",
  "fade-right": "translateX(30px)",
  "zoom-in": "scale(0.9)",
  "zoom-out": "scale(1.1)",
  "flip-up": "perspective(1000px) rotateX(10deg) translateY(20px)",
  "flip-down": "perspective(1000px) rotateX(-10deg) translateY(-20px)",
};

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  animation?: keyof typeof transforms;
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  immediate?: boolean;
}

/** Share one observer across a directory. Do not hide SSR content, replay
 * visible items on hydration or interrupt a filter/selection animation. */
function observeEntrances(elements: HTMLElement[], {
  animation = "fade-up", delay = 0, duration = 440, threshold = 0, once = true,
}: Omit<ScrollRevealProps, "children"> = {}) {
  if (!elements.length || !("IntersectionObserver" in window)) return;
  const initialized = new WeakSet<Element>();
  const running = new Map<HTMLElement, Animation>();
  function cancel(element: HTMLElement) {
    running.get(element)?.cancel();
    running.delete(element);
  }
  function onFocus(event: FocusEvent) {
    if (event.currentTarget instanceof HTMLElement) cancel(event.currentTarget);
  }

  const observer = new IntersectionObserver(entries => {
    let stagger = 0;
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      const first = !initialized.has(element);
      initialized.add(element);
      cancel(element);
      if (!entry.isIntersecting) continue;
      if (once) observer.unobserve(element);
      if (first || !element.animate || !motionAllowed() || element.matches(":focus-within") || element.getAnimations().length) continue;
      const entrance = element.animate(
        [{ opacity: .12, transform: transforms[animation] }, { opacity: 1, transform: "none" }],
        { duration, delay: delay + stagger, easing: "cubic-bezier(.22,.85,.25,1)", fill: "backwards" },
      );
      running.set(element, entrance);
      entrance.onfinish = () => running.delete(element);
      stagger = Math.min(120, stagger + 42);
    }
  }, { threshold });
  for (const element of elements) {
    observer.observe(element);
    element.addEventListener("focusin", onFocus);
  }
  const stop = () => running.forEach((_, element) => cancel(element));
  const unsubscribe = onMotionChange(stop);
  return () => {
    observer.disconnect();
    for (const element of elements) element.removeEventListener("focusin", onFocus);
    unsubscribe();
    stop();
  };
}

export function observeSectionEntrances(page: HTMLElement) {
  return observeEntrances(Array.from(page.querySelectorAll<HTMLElement>("[data-stagger] > *, [data-reveal]")));
}

/** The resting HTML is readable. Only animate an entrance after hydration. */
export default function ScrollReveal({
  children, className, animation = "fade-up", delay = 0, duration = 600,
  threshold = 0.1, once = true, immediate = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!immediate && ref.current) {
      return observeEntrances([ref.current], { animation, delay, duration, threshold, once });
    }
  }, [animation, delay, duration, immediate, once, threshold]);

  return <div ref={ref} className={`min-w-0 ${immediate ? "reveal-in" : ""} ${className ?? ""}`}>{children}</div>;
}

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  end, duration = 2000, prefix = "", suffix = "", className,
}: AnimatedCounterProps) {
  const [count, setCount] = useState<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window) || duration <= 0) return;
    if (!motionAllowed()) return;
    let frame: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const animate = (now: number) => {
        const progress = Math.min(Math.max(0, now - start) / duration, 1);
        setCount(progress === 1 ? null : Math.floor((1 - (1 - progress) ** 4) * end));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.5 });

    const stop = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setCount(null);
    };
    observer.observe(element);
    const unsubscribe = onMotionChange(stop);
    return () => {
      unsubscribe();
      stop();
    };
  }, [end, duration]);

  return <span ref={ref} className={className}>{prefix}{count ?? end}{suffix}</span>;
}

export function StaggerContainer({
  children, className, staggerDelay = 100, animation = "fade-up",
}: Pick<ScrollRevealProps, "children" | "className" | "animation"> & { staggerDelay?: number }) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => (
        <ScrollReveal animation={animation} delay={index * staggerDelay}>{child}</ScrollReveal>
      ))}
    </div>
  );
}
