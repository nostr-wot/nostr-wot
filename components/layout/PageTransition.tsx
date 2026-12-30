"use client";

import { useEffect, useLayoutEffect, useRef, ViewTransition, type ReactNode } from "react";
import { observeSectionEntrances } from "@/components/ui/ScrollReveal";
import { motionAllowed, onMotionChange } from "@/components/ui/motion";
import { usePathname } from "next/navigation";

/** Keep persistent layouts mounted. Only the route surface changes under the header. */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const restoringHistory = useRef(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (container.current) return observeSectionEntrances(container.current);
  }, [pathname]);

  useLayoutEffect(() => {
    const onPopState = () => { restoringHistory.current = window.location.pathname !== previousPath.current; };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    container.current?.setAttribute("data-routed", "");
    const restoring = restoringHistory.current;
    restoringHistory.current = false;
    if (!restoring && !window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // History restoration and older engines can commit without snapshots.
    const node = container.current;
    const captured = "activeViewTransition" in document
      ? document.activeViewTransition
      : !restoring && "startViewTransition" in document;
    if (captured || !node?.animate || !motionAllowed()) return;
    const animation = node.animate(
      [{ opacity: .25, translate: "0 16px" }, { opacity: 1, translate: "none" }],
      { duration: 360, easing: "cubic-bezier(.22, 1, .36, 1)" },
    );
    const cancel = () => animation.cancel();
    const unsubscribe = onMotionChange(cancel);
    animation.onfinish = unsubscribe;
    return () => { unsubscribe(); cancel(); };
  }, [pathname]);

  return (
    <ViewTransition name="site-page" default="none" update={{ default: "none", navigate: "route" }}>
      <div ref={container} className="page-transition" data-path={pathname}>{children}</div>
    </ViewTransition>
  );
}
