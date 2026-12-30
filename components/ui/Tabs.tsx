"use client";

import { motionAllowed, playGroup } from "@/components/ui/motion";
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { focusRing } from "./focus-ring";

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
}

type Origin = { bounds: DOMRect; direction: number };

/** Move the new tab's marker from the previous marker's on-screen position.
 * Each button owns its marker, so resizing, wrapping and translated labels
 * need no ongoing measurements, including before hydration. */
function slide(origin: Origin, marker: HTMLElement, panel: HTMLElement) {
  if (!marker.animate || !motionAllowed()) return;

  const to = marker.getBoundingClientRect();
  const from = origin.bounds;
  if (!to.width || !from.width) return;

  const easing = "cubic-bezier(.2,.8,.2,1)";
  const start = Math.abs(from.top - to.top) < 4
    ? { transform: `translateX(${from.left - to.left}px) scaleX(${from.width / to.width})` }
    : { opacity: 0, transform: "scaleX(.5)" };
  const offset = origin.direction * Math.min(panel.clientWidth * .05, 24);
  const indicator = marker.animate([start, { transform: "none", opacity: 1 }], { duration: 300, easing });
  const entrance = panel.animate([
    { transform: `translateX(${offset}px)`, opacity: .12 },
    { transform: "none", opacity: 1 },
  ], { duration: 380, easing });

  return playGroup([indicator, entrance], panel);
}

/**
 * An accessible tab set following the ARIA tabs pattern: one tab stop for the
 * whole list, arrow keys to move between tabs, and Home/End to jump to the
 * ends. Selection follows focus, which suits panels that are already rendered.
 *
 * Every panel stays in the document and is hidden with the `hidden` attribute
 * rather than being unmounted, so all of the content is still present in the
 * HTML a crawler receives. Only its visibility changes.
 */
export function Tabs({ items, label, className = "", variant = "underline" }: {
  items: TabItem[];
  label: string;
  className?: string;
  variant?: "underline" | "segmented";
}) {
  const segmented = variant === "segmented";
  const [active, setActive] = useState(items[0]?.id);
  const base = useId();
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const marker = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const origin = useRef<Origin | null>(null);
  const ids = items.map(item => item.id);

  const select = (id: string) => {
    if (id === active) return;
    if (marker.current) {
      origin.current = {
        bounds: marker.current.getBoundingClientRect(),
        direction: ids.indexOf(id) > ids.indexOf(active) ? 1 : -1,
      };
    }
    setActive(id);
  };

  useLayoutEffect(() => {
    const previous = origin.current;
    origin.current = null;
    if (previous && marker.current && panel.current) return slide(previous, marker.current, panel.current);
  }, [active]);

  const focus = (id: string) => {
    select(id);
    tabs.current[id]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const index = ids.indexOf(active);
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      focus(ids[(index + delta + ids.length) % ids.length]);
    } else if (event.key === "Home") {
      event.preventDefault();
      focus(ids[0]);
    } else if (event.key === "End") {
      event.preventDefault();
      focus(ids[ids.length - 1]);
    }
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className={segmented
          ? "relative z-0 mx-auto flex w-fit max-w-full rounded-xl bg-gray-200/70 p-1 dark:bg-gray-800"
          : "relative z-0 flex flex-wrap gap-1 border-b border-gray-200 dark:border-gray-800"}
      >
        {items.map(item => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              ref={node => {
                tabs.current[item.id] = node;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(item.id)}
              className={`relative inline-flex min-w-0 items-center justify-center gap-2 py-2.5 text-sm font-semibold motion-safe:transition-colors [[data-motion=paused]_&]:transition-none ${focusRing} ${segmented
                ? "rounded-lg px-2.5 sm:px-6"
                : "-mb-px rounded-t-lg border-b-2 border-transparent px-4 aria-[selected=false]:hover:border-gray-300"
              } ${selected
                ? "text-primary-dark dark:text-indigo-300"
                : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              }`}
            >
              {selected && (
                <span ref={marker} aria-hidden="true" className={`pointer-events-none absolute -z-10 origin-left ${segmented
                  ? "inset-0 rounded-lg bg-white shadow-sm dark:bg-gray-700"
                  : "inset-x-0 -bottom-0.5 h-0.5 bg-primary"
                }`} />
              )}
              {item.icon && <span aria-hidden="true" className="hidden sm:inline-flex">{item.icon}</span>}
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map(item => {
        const selected = item.id === active;
        return (
          <div
            key={item.id}
            ref={selected ? panel : undefined}
            role="tabpanel"
            id={`${base}-panel-${item.id}`}
            aria-labelledby={`${base}-tab-${item.id}`}
            tabIndex={0}
            hidden={!selected}
            className={`rounded-xl ${segmented ? "mt-9 md:mt-12" : "pt-6"} ${focusRing}`}
          >
            {item.content}
          </div>
        );
      })}
    </div>
  );
}
