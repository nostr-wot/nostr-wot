"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "@/i18n/routing";
import { isMotionPaused, setMotionPaused, subscribeToPause } from "@/components/ui/motion";
import { Header, Footer, PageTransition } from "@/components/layout";

const PeopleNetwork = dynamic(() => import("@/components/illustrations/PeopleNetwork"), { ssr: false });
const serverPaused = () => false;
const networkPages = new Set(["/", "/features", "/guides", "/docs", "/news", "/about", "/oracle", "/download"]);

export default function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const animated = networkPages.has(pathname);
  const workshop = pathname === "/labs/labitconf" || pathname === "/deck";

  const paused = useSyncExternalStore(subscribeToPause, isMotionPaused, serverPaused);

  return (
    <div className="isolate" data-motion={paused ? "paused" : "playing"}>
      {!workshop && <Header blend={animated} />}
      {animated && <PeopleNetwork pathname={pathname} paused={paused} onToggle={() => setMotionPaused(!paused)} />}
      <div className={workshop ? "" : "pt-16"}>
        <PageTransition>{children}</PageTransition>
      </div>
      {!workshop && <Footer />}
    </div>
  );
}
