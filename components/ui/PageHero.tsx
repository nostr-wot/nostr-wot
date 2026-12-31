import { ViewTransition, type ReactNode } from "react";

interface PageHeroProps {
  title: ReactNode;
  subtitle: ReactNode;
  variant?: "standard" | "compact" | "showcase" | "chapter" | "directory" | "inset";
  align?: "center" | "left";
  artwork?: ReactNode;
  children?: ReactNode;
  network?: "home" | "sides" | "hub";
}

const sizes = {
  compact: { section: "py-10 md:py-16", title: "text-3xl sm:text-4xl" },
  standard: { section: "py-12 md:py-20", title: "text-4xl md:text-5xl" },
  chapter: { section: "py-10 md:py-14", title: "text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.06]" },
  directory: { section: "py-5 md:py-9", title: "text-3xl md:text-5xl leading-[1.08]" },
  inset: { section: "pb-10", title: "text-4xl" },
  showcase: { section: "network-hero", title: "network-title" },
};

/** Product pages can pair their introduction with art and platform actions. */
export function PageHero({ title, subtitle, variant = "standard", align = "center", artwork, network, children }: PageHeroProps) {
  const centered = align === "center";
  const size = sizes[variant];
  const directory = variant === "directory" && Boolean(artwork);
  const illustrated = variant === "chapter" || variant === "inset" || directory;
  const columns = directory ? "grid-cols-[minmax(0,1fr)_36%] gap-x-3 md:grid-cols-[1.4fr_1fr] md:gap-4" : "gap-8 md:grid-cols-2 lg:gap-10";
  return (
    <section
      data-intro={variant}
      data-network={network === "hub" ? undefined : network}
      className={`${network || illustrated ? "" : "bg-white dark:bg-gray-950"} ${size.section}`}
    >
      <div className={`mx-auto max-w-6xl ${variant === "inset" ? "" : directory ? "px-5 sm:px-6" : "px-6"} ${artwork ? `grid items-center ${columns}` : ""}`}>
        <div className={`min-w-0 ${directory ? "max-md:contents" : ""} ${centered ? "mx-auto max-w-3xl text-center" : ""}`}>
          <h1 className={`${size.title} font-bold tracking-tight text-balance wrap-anywhere`}>{title}</h1>
          <p className={`${directory ? "col-span-full mt-2 text-base md:mt-4 md:text-lg" : "mt-4 text-lg"} max-w-2xl leading-relaxed text-pretty text-gray-600 dark:text-gray-300 ${centered ? "mx-auto" : ""}`}>{subtitle}</p>
          {directory ? <div className="col-span-full">{children}</div> : children}
        </div>
        {artwork && (
          <ViewTransition name="intro-art" default="none" enter="scene" exit="scene" share="scene">
            <div
              data-network={illustrated ? "chapter" : undefined}
              aria-hidden={illustrated || undefined}
              className={illustrated ? `chapter-art mx-auto w-full min-w-0 ${directory ? "col-start-2 row-start-1 max-w-52 md:max-w-sm" : "max-w-sm md:max-w-[28rem]"}` : "min-w-0"}
            >
              {artwork}
            </div>
          </ViewTransition>
        )}
      </div>
    </section>
  );
}
