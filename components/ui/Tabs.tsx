"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { focusRing } from "./focus-ring";

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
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
  const ids = items.map(item => item.id);

  const focus = (id: string) => {
    setActive(id);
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
          ? "mx-auto flex w-fit max-w-full rounded-xl bg-gray-200/70 p-1 dark:bg-gray-800"
          : "flex flex-wrap gap-1 border-b border-gray-200 dark:border-gray-800"}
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
              onClick={() => setActive(item.id)}
              className={`inline-flex min-w-0 items-center justify-center gap-2 py-2.5 text-sm font-semibold transition-colors ${focusRing} ${segmented
                ? "rounded-lg px-2.5 sm:px-6 aria-selected:bg-white aria-selected:shadow-sm dark:aria-selected:bg-gray-700"
                : "-mb-px rounded-t-lg border-b-2 border-transparent px-4 hover:border-gray-300 aria-selected:border-primary"
              } ${selected
                ? "text-primary-dark dark:text-indigo-300"
                : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              }`}
            >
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
            role="tabpanel"
            id={`${base}-panel-${item.id}`}
            aria-labelledby={`${base}-tab-${item.id}`}
            tabIndex={0}
            hidden={!selected}
            className={`rounded-xl ${segmented ? "mt-9 md:mt-12" : "pt-6"} ${focusRing}`}
          >
            <div className={selected ? "reveal-in" : undefined}>{item.content}</div>
          </div>
        );
      })}
    </div>
  );
}
