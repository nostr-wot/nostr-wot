"use client";

import { Fragment, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ChevronDownIcon, CodeOutlineIcon, SearchIcon } from "@/components/icons";
import { Modal, focusRing } from "@/components/ui";
import { Link, usePathname } from "@/i18n/routing";
import styles from "./DocsNav.module.css";

interface NavLink { href: string; label: string; parentPath?: string; task?: string }
interface NavSection { title: string; links: NavLink[] }

function useCurrentLink(pathname: string, sections: NavSection[]) {
  const [current, setCurrent] = useState(pathname);
  useEffect(() => {
    const anchors = sections.flatMap(section => section.links)
      .filter(link => link.href.startsWith(`${pathname}#`))
      .map(({ href }) => ({ href, id: href.split("#")[1] }));
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = Math.min(180, window.innerHeight * 0.35);
      let nearest = -Infinity;
      let href = pathname;
      // The article and the navigation can order endpoints differently.
      for (const anchor of anchors) {
        const top = document.getElementById(anchor.id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= threshold && top > nearest) {
          nearest = top;
          href = anchor.href;
        }
      }
      setCurrent(href);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [pathname, sections]);

  return current.split("#")[0] === pathname ? current : pathname;
}

// The first docs link is the section's landing page. Resource groups have no
// landing page and retain their original link labels.
function groupLinks({ title, links }: NavSection) {
  const first = links[0]?.href;
  const root = first?.startsWith("/docs") && !first.includes("#") ? first : undefined;
  const entries = links.map(link => {
    const primary = link.href === root;
    const parent = links.find(item => item.href === link.parentPath);
    return {
      href: link.href,
      label: primary ? title : link.label,
      primary,
      parent: primary ? undefined : link.parentPath ?? root,
      context: primary ? "" : [parent?.label ?? title, link.task].filter(Boolean).join(" · "),
      search: [title, parent?.label, link.label, link.href, link.task].join(" ").toLowerCase(),
    };
  });
  return { title, root, entries };
}

// Allow breaks between endpoint segments without inserting characters into copied paths.
function labelText(label: string) {
  if (!/^[A-Z]+ \//.test(label)) return label;
  return label.split(/(?=\/)/).map((part, index) => (
    <Fragment key={index}>{index > 1 && <wbr />}{part}</Fragment>
  ));
}

function revealCurrentLink(list: HTMLElement) {
  const active = list.querySelector<HTMLElement>("[aria-current]");
  if (!active?.offsetParent || active.closest("[inert]") || list.contains(document.activeElement)) return;
  // Scroll within the sidebar, never the article.
  const { top, bottom } = list.getBoundingClientRect();
  const item = active.getBoundingClientRect();
  if (item.top < top) list.scrollTop += item.top - top - 4;
  if (item.bottom > bottom) list.scrollTop += item.bottom - bottom + 4;
}

const activeStyle = "bg-indigo-50 font-semibold text-indigo-800 dark:bg-indigo-400/15 dark:text-indigo-200";
const linkStyle = `flex-1 min-w-0 rounded-lg px-2.5 py-2 wrap-anywhere hover:text-primary-dark dark:hover:text-indigo-200 ${focusRing}`;

function Navigation({ sections, current, onNavigate }: {
  sections: NavSection[];
  current: string;
  onNavigate?: () => void;
}) {
  const t = useTranslations("docs");
  const guideLabels = useTranslations("guides.sidebar");
  const navId = useId();
  const search = useRef<HTMLInputElement>(null);
  const nav = useRef<HTMLElement>(null);
  const path = current.split("#")[0];
  const [previousPath, setPreviousPath] = useState(path);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  // Keep the sidebar mounted across pages so open branches can fold into the next selection.
  if (path !== previousPath) {
    setPreviousPath(path);
    setExpanded({});
    setQuery("");
  }

  const groups = useMemo(() => sections.map(groupLinks), [sections]);
  const term = query.trim().toLowerCase();
  const words = term.split(/\s+/);
  const candidates = term ? groups.flatMap(group => group.entries) : [];
  const matches = new Set(candidates.filter(link => words.every(word => link.search.includes(word))));

  useEffect(() => {
    const list = nav.current;
    if (!list) return;
    if (term) list.scrollTop = 0;
    else revealCurrentLink(list);
  }, [current, term]);

  function navigate(href: string) {
    // A new page resets the sidebar when it arrives. Keep the current branch
    // steady while it loads, especially when following a manually opened link.
    if (href.split("#")[0] === path) {
      setQuery("");
      setExpanded({});
    }
    onNavigate?.();
  }

  function searchKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!term || event.nativeEvent.isComposing) return;
    const links = Array.from(nav.current?.querySelectorAll<HTMLAnchorElement>("li:not([inert]) a") ?? []);
    if (event.key === "Enter" && event.target === search.current) {
      event.preventDefault();
      links[0]?.click();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const items = [search.current, ...links];
      const index = items.indexOf(event.target as HTMLAnchorElement | HTMLInputElement);
      items[(index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
    }
  }

  const location = (href: string) => href !== current ? undefined : href.includes("#") ? "location" : "page";

  return (
    <>
      <div className="relative mx-1 mb-3 shrink-0">
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-2 flex items-center">
          <SearchIcon className="size-6 [&_*]:animate-none!" />
        </span>
        <input
          ref={search}
          type="search"
          aria-label={t("navigationSearch")}
          aria-controls={navId}
          placeholder={guideLabels("searchTopics")}
          value={query}
          onChange={event => setQuery(event.target.value)}
          onKeyDown={searchKeyDown}
          className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-2 pl-9 outline-none placeholder:text-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/30 lg:text-sm dark:border-gray-700 dark:bg-gray-900 dark:placeholder:text-gray-400"
        />
      </div>
      <nav
        ref={nav}
        id={navId}
        onKeyDown={searchKeyDown}
        onTransitionEnd={event => {
          if (!term && event.propertyName === "grid-template-rows") revealCurrentLink(event.currentTarget);
        }}
        aria-label={t("meta.title")}
        className={`${styles.navigation} min-h-0 overflow-y-auto overscroll-contain p-1 text-sm leading-5`}
      >
        {term ? (
          <div className={styles.results}>
            {matches.size === 0 && (
              <p role="status" className="p-2 text-gray-600 dark:text-gray-300">{t("navigationNoResults")}</p>
            )}
            <ul>
              {candidates.map(link => (
                <li key={link.href} className={styles.branch} inert={!matches.has(link)}>
                  <div>
                    <Link
                      href={link.href}
                      aria-current={location(link.href)}
                      prefetch={false}
                      onNavigate={() => navigate(link.href)}
                      className={`block ${linkStyle} ${current === link.href ? activeStyle : "hover:bg-gray-100 dark:hover:bg-gray-800"}`}
                    >
                      <span className="font-medium">{labelText(link.label)}</span>
                      {link.context && <span className="block text-xs text-gray-600 dark:text-gray-400">{link.context}</span>}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : groups.map(({ title, entries, root }) => {
          const selected = entries.find(entry => entry.href === current);
          function row({ href, label, primary }: (typeof entries)[number]): ReactNode {
            const children = entries.filter(link => link.parent === href);
            const currentBranch = primary ? !!selected : selected?.parent === href;
            const collapsible = children.length > 0 && href !== "/docs";
            const open = !collapsible || (expanded[href] ?? (currentBranch || href === current));
            const listId = `${navId}-${href}`;
            const tone = current === href ? activeStyle : currentBranch
              ? "font-semibold text-primary-dark dark:text-indigo-300"
              : primary ? "font-semibold text-gray-900 dark:text-gray-100" : "text-gray-600 dark:text-gray-300";
            return (
              <li key={href}>
                <div className="flex items-center gap-1">
                  <Link href={href} aria-current={location(href)} onNavigate={() => navigate(href)} className={`${linkStyle} ${tone}`}>{labelText(label)}</Link>
                  {collapsible && (
                    <button
                      type="button"
                      aria-label={`${t("labels.toggleNavigation")} · ${label}`}
                      aria-expanded={open}
                      aria-controls={listId}
                      onClick={() => setExpanded(state => ({ ...state, [href]: !open }))}
                      className={`grid size-10 shrink-0 place-items-center rounded-lg text-gray-600 hover:bg-gray-100 lg:size-8 dark:text-gray-300 dark:hover:bg-gray-800 ${focusRing}`}
                    >
                      <span aria-hidden="true"><ChevronDownIcon /></span>
                    </button>
                  )}
                </div>
                {children.length > 0 && (
                  <div id={listId} inert={!open} className={styles.branch}>
                    <div>
                      <ul className="my-1 ml-3 border-l border-gray-200 pl-2 dark:border-gray-700">
                        {children.map(row)}
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            );
          }
          return (
            <div key={root ?? title}>
              {!root && <p className="mt-4 border-t border-gray-200 px-2.5 pt-4 pb-1 font-semibold dark:border-gray-700">{title}</p>}
              <ul>{entries.filter(entry => !entry.parent).map(row)}</ul>
            </div>
          );
        })}
      </nav>
    </>
  );
}

export function DocsNav({ sections }: { sections: NavSection[] }) {
  const t = useTranslations("docs");
  const pathname = usePathname();
  const current = useCurrentLink(pathname, sections);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={t("labels.documentationMenu")}
        aria-expanded={open}
        onClick={event => {
          event.currentTarget.focus({ preventScroll: true });
          setOpen(true);
        }}
        className={`sticky top-16 z-20 flex w-full items-center gap-3 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-left font-semibold text-indigo-800 lg:hidden dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-200 ${focusRing}`}
      >
        <span aria-hidden="true"><CodeOutlineIcon className="size-5" /></span>
        <span className="flex-1">{t("meta.title")}</span>
        <span aria-hidden="true"><ChevronDownIcon /></span>
      </button>
      <Modal open={open} centered={false} onClose={() => setOpen(false)} title={t("meta.title")} closeLabel={t("labels.closeNavigation")}>
        <div className="flex min-h-0 flex-col px-3 pt-4 pb-2">
          <Navigation sections={sections} current={current} onNavigate={() => setOpen(false)} />
        </div>
      </Modal>
      <aside className="hidden [view-transition-name:docs-sidebar] shrink-0 self-start border-r border-gray-200 pr-4 lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100dvh-7.5rem)] lg:w-64 lg:flex-col dark:border-gray-800">
        <p className="mb-4 flex items-center gap-2 px-1 text-lg font-bold tracking-tight">
          <span aria-hidden="true" className="text-primary-dark dark:text-indigo-300"><CodeOutlineIcon className="size-5" /></span>
          {t("meta.title")}
        </p>
        <Navigation sections={sections} current={current} />
      </aside>
    </>
  );
}
