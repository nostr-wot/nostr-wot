import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { focusRing, NewsletterForm } from "@/components/ui";

type NewsletterProps = {
  variant?: "standard" | "compact" | "split";
  children?: ReactNode;
};

const layouts = {
  standard: "mt-14 border-t border-gray-200 pt-10 text-center dark:border-gray-800",
  compact: "rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800/50",
  split: "mt-12 grid items-center gap-8 border-t border-gray-200 pt-12 md:grid-cols-2 lg:gap-16 dark:border-gray-800",
};

export function NewsletterSection({ variant = "standard", children }: NewsletterProps) {
  const t = useTranslations("home.newsletter");
  const common = useTranslations("common");
  const compact = variant === "compact";
  const Heading = variant === "split" ? "h2" : "h3";
  return (
    <div className={layouts[variant]}>
      <div className={variant === "standard" ? "mx-auto max-w-xl" : ""}>
        <Heading className={`${compact ? "text-lg" : "text-2xl tracking-tight"} mb-3 font-bold text-gray-900 dark:text-white`}>{t("title")}</Heading>
        <p className={`${compact ? "text-sm" : ""} text-pretty text-gray-600 dark:text-gray-400`}>{t("description")}</p>
        {children}
      </div>
      <div className={variant === "split" ? "text-center" : "mt-6"}>
        <NewsletterForm stacked={compact} />
        <Link href="/newsletters" className={`mt-4 inline-block rounded text-sm text-primary-dark underline underline-offset-4 dark:text-indigo-300 ${focusRing}`}>{common("nav.newsletters")}</Link>
      </div>
    </div>
  );
}
