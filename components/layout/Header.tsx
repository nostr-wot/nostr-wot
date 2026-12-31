"use client";

import { ViewTransition, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { LinkButton, ThemeToggle, LanguageSwitcher, focusRing } from "@/components/ui";
import { BrandLockup } from "@/components/icons/BrandLockup";
import { CloseIcon, LogoIcon } from "@/components/icons";

const navigation = [
  ["/features", "features"],
  ["/guides", "guides"],
  ["/docs", "developers"],
  ["/news", "news"],
  ["/help", "help"],
] as const;

export default function Header({ blend = false }: { blend?: boolean }) {
  const t = useTranslations("common");
  const labels = useTranslations("docs.labels");
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [scrollPath, setScrollPath] = useState(pathname);
  if (scrollPath !== pathname) {
    setScrollPath(pathname);
    setHidden(false);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      setAtTop(y <= 4);
      if (blend || y <= 64) setHidden(false);
      else if (Math.abs(y - lastY) > 8) {
        const interacting = header.current?.querySelector(':focus-visible, [aria-expanded="true"]');
        setHidden(y > lastY && !interacting);
      } else return;
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [blend, pathname]);

  return (
    <header
      ref={header}
      onFocusCapture={() => setHidden(false)}
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      className={`fixed inset-x-0 top-0 z-50 h-16 border-b transition-[transform,background-color,border-color] duration-200 motion-reduce:transition-none ${blend && atTop && !open ? "border-transparent" : "border-gray-200/70 bg-white/95 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/95"} ${hidden ? "-translate-y-full" : ""}`}
    >
      <nav aria-label={labels("navigation")} className="mx-auto flex h-full max-w-6xl items-center gap-2 px-3 min-[375px]:px-6 lg:gap-6">
        <Link href="/" onClick={() => setOpen(false)} className={`mr-auto inline-flex rounded ${focusRing}`}>
          <span className="min-[360px]:hidden"><LogoIcon /><span className="sr-only">Nostr WoT</span></span>
          <span className="hidden min-[360px]:inline-flex"><BrandLockup /></span>
        </Link>
        <div className="lg:hidden">
          <LinkButton href="/download" size="sm" onClick={() => setOpen(false)}>{t("buttons.download")}</LinkButton>
        </div>
        <button
          ref={trigger}
          type="button"
          className={`grid size-10 shrink-0 place-items-center rounded-lg hover:bg-gray-100 lg:hidden dark:hover:bg-gray-800 ${focusRing}`}
          aria-label={labels(open ? "closeNavigation" : "toggleNavigation")}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon className="size-5" /> : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
        <div
          id="site-navigation"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] flex-col overflow-auto border-b border-gray-200 bg-white px-6 py-3 shadow-md lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-6 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none dark:border-gray-800 dark:bg-gray-950 lg:dark:bg-transparent`}
        >
          {navigation.map(([href, key]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "location" : undefined}
              onClick={() => setOpen(false)}
              className={`site-nav-link relative rounded py-3 font-medium text-gray-600 hover:text-gray-950 aria-current:text-primary-dark lg:py-1 lg:text-sm dark:text-gray-300 dark:hover:text-white dark:aria-current:text-indigo-300 ${focusRing}`}
            >
              {t(`nav.${key}`)}
              {(pathname === href || pathname.startsWith(`${href}/`)) && (
                <ViewTransition name="nav-marker" default="none" share="nav-line" enter="nav-line" exit="nav-line">
                  <span aria-hidden="true" className="nav-marker" />
                </ViewTransition>
              )}
            </Link>
          ))}
          <div className="hidden lg:block">
            <LinkButton href="/download" size="sm">{t("buttons.download")}</LinkButton>
          </div>
          <div className="flex items-center justify-between border-t border-gray-200 pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4 dark:border-gray-800">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
