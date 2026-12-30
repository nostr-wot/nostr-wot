"use client";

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

/** The resting HTML is readable. Only animate an entrance after hydration. */
export default function ScrollReveal({
  children, className, animation = "fade-up", delay = 0, duration = 600,
  threshold = 0.1, once = true, immediate = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (immediate || !element?.animate || !window.matchMedia) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    let entrance: Animation | undefined;
    let observer: IntersectionObserver | undefined;

    const play = () => {
      if (motion.matches || element.matches(":focus-within")) return;
      entrance?.cancel();
      entrance = element.animate(
        [{ opacity: 0, transform: transforms[animation] }, { opacity: 1, transform: "none" }],
        { duration, delay, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "backwards" },
      );
    };
    const cancel = () => entrance?.cancel();

    if ("IntersectionObserver" in window) {
      // Don't hide content that was already on screen while the page hydrated.
      let first = true;
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          if (!first) play();
          if (once) observer?.disconnect();
        } else {
          cancel();
        }
        first = false;
      }, { threshold });
      observer.observe(element);
    }

    motion.addEventListener("change", cancel);
    element.addEventListener("focusin", cancel);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", cancel);
      element.removeEventListener("focusin", cancel);
      cancel();
    };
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
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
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
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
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
