"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { usePathname } from "@/i18n/routing";
import { Header, Footer, PageTransition } from "@/components/layout";

const PeopleNetwork = dynamic(() => import("@/components/illustrations/PeopleNetwork"), { ssr: false });
const networkPages = new Set(["/", "/features", "/guides", "/docs", "/news", "/about", "/oracle", "/download"]);

export default function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const animated = networkPages.has(pathname);
  const workshop = pathname === "/labs/labitconf" || pathname === "/deck";

  return (
    <div className="isolate">
      {!workshop && <Header blend={animated} />}
      {animated && <PeopleNetwork pathname={pathname} />}
      <div className={workshop ? "" : "pt-16"}>
        <PageTransition>{children}</PageTransition>
      </div>
      {!workshop && <Footer />}
    </div>
  );
}
