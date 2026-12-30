import type { ReactNode } from "react";

interface PageHeroProps {
  title: ReactNode;
  subtitle: string;
  variant?: "standard" | "compact" | "showcase";
  align?: "center" | "left";
  artwork?: ReactNode;
  children?: ReactNode;
  network?: "home" | "sides" | "hub";
}

const sizes = {
  compact: { section: "py-10 md:py-16", title: "text-3xl sm:text-4xl" },
  standard: { section: "py-12 md:py-20", title: "text-4xl md:text-5xl" },
  showcase: { section: "network-hero", title: "network-title" },
};

/** Product pages can pair their introduction with art and platform actions. */
export function PageHero({ title, subtitle, variant = "standard", align = "center", artwork, network, children }: PageHeroProps) {
  const centered = align === "center";
  const size = sizes[variant];
  return (
    <section
      data-network={network === "hub" ? undefined : network}
      className={`${network ? "" : "bg-white dark:bg-gray-950"} ${size.section}`}
    >
      <div className={`mx-auto max-w-6xl px-6 ${artwork ? "grid items-center gap-8 md:grid-cols-2 lg:gap-14" : ""}`}>
        <div className={`min-w-0 ${centered ? "mx-auto max-w-3xl text-center" : ""}`}>
          <h1 className={`${size.title} font-bold tracking-tight text-balance wrap-anywhere`}>{title}</h1>
          <p className={`mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-gray-600 dark:text-gray-300 ${centered ? "mx-auto" : ""}`}>{subtitle}</p>
          {children}
        </div>
        {artwork && <div className="min-w-0">{artwork}</div>}
      </div>
    </section>
  );
}
