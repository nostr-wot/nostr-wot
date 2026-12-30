import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

interface PageHeroProps {
  title: string;
  subtitle: string;
  variant?: "standard" | "compact";
  children?: ReactNode;
}

/** Centered gradient introduction. Keep product-specific actions in the page. */
export function PageHero({ title, subtitle, variant = "standard", children }: PageHeroProps) {
  const compact = variant === "compact";
  return (
    <section className={`bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 ${compact ? "py-16" : "py-20"}`}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal animation={compact ? "fade-up" : "fade-down"}>
          <h1 className={`text-4xl font-bold wrap-anywhere ${compact ? "mb-4" : "md:text-5xl mb-6"}`}>{title}</h1>
        </ScrollReveal>
        <ScrollReveal delay={compact ? 0 : 100}>
          <p className={`text-xl text-gray-600 ${compact ? "dark:text-gray-400" : "dark:text-gray-300 max-w-3xl mx-auto"}`}>{subtitle}</p>
        </ScrollReveal>
        {children}
      </div>
    </section>
  );
}
