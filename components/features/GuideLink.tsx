import type { ComponentType } from "react";
import { ChevronRightIcon } from "@/components/icons";
import { focusRing } from "@/components/ui";
import type { Locale } from "@/i18n/config";
import { Link } from "@/i18n/routing";
import { guideHref } from "@/lib/guides";

interface GuideLinkProps {
  locale: Locale;
  guide: string;
  Icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  variant?: "standard" | "compact";
}

/** A compact strip below the page title or a full row in a guide section. */
export function GuideLink({ locale, guide, Icon, title, description, variant = "standard" }: GuideLinkProps) {
  const compact = variant === "compact";
  const Heading = compact ? "h2" : "h3";
  return (
    <Link
      href={guideHref(guide, locale)}
      className={`group flex h-full items-start rounded-lg hover:no-underline ${compact ? "gap-3 py-2" : "gap-4 py-5 md:py-6"} ${focusRing}`}
    >
      <span aria-hidden="true" className={`shrink-0 text-primary-dark dark:text-indigo-300 ${compact ? "mt-0.5" : "grid size-11 place-items-center rounded-2xl bg-indigo-100/80 dark:bg-indigo-900/50 motion-safe:transition-transform motion-safe:group-hover:-rotate-6"}`}>
        <Icon className="size-6" />
      </span>
      <div className="min-w-0 flex-1 wrap-anywhere">
        <Heading className={`font-semibold group-hover:text-primary-dark dark:group-hover:text-indigo-300 ${compact ? "text-base" : "text-lg"}`}>
          {title}
        </Heading>
        <p className={`mt-1 leading-relaxed text-gray-600 dark:text-gray-400 ${compact ? "text-sm" : "text-base"}`}>{description}</p>
      </div>
      {!compact && (
        <span aria-hidden="true" className="mt-1.5 shrink-0 text-gray-500 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 group-hover:text-primary-dark dark:group-hover:text-indigo-300 dark:text-gray-400">
          <ChevronRightIcon className="size-4" />
        </span>
      )}
    </Link>
  );
}
