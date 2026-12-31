import type { ReactNode } from "react";
import { Link } from "@/i18n/routing";
import { Card, focusRing } from "@/components/ui";
import { ChevronRightIcon } from "@/components/icons";

type DocLinkCardProps = {
  href: string;
  title: string;
  children?: ReactNode;
  icon?: ReactNode;
  variant?: "overview" | "topic" | "package" | "row" | "action";
  version?: string;
};

export function DocLinkCard({ href, title, children, icon, variant = "topic", version }: DocLinkCardProps) {
  if (variant === "row" || variant === "action") {
    const action = variant === "action";
    return (
      <Link
        href={href}
        className={`group flex min-w-0 items-center gap-3 rounded-xl transition-colors hover:bg-indigo-50/70 dark:hover:bg-indigo-950/50 ${action ? "border border-gray-200 bg-white/80 p-3 hover:border-indigo-300 sm:p-4 dark:border-gray-700 dark:bg-gray-900" : "-mx-2 px-2 py-4 sm:gap-4"} ${focusRing}`}
      >
        {icon && <span aria-hidden="true" className="shrink-0 text-primary-dark dark:text-indigo-300 [&_*]:animate-none">{icon}</span>}
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold leading-snug text-gray-900 group-hover:text-primary-dark dark:text-white dark:group-hover:text-indigo-300">{title}</h3>
          {children && <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{children}</p>}
        </div>
        <span aria-hidden="true" className="shrink-0 text-gray-500 group-hover:text-primary-dark motion-safe:transition-transform motion-safe:group-hover:translate-x-1 dark:text-gray-400 dark:group-hover:text-indigo-300">
          <ChevronRightIcon className="size-4" />
        </span>
      </Link>
    );
  }
  const Heading = variant === "overview" ? "h2" : "h3";
  return (
    <Link href={href} className={`group block min-w-0 rounded-xl hover:no-underline ${focusRing}`}>
      <Card variant="interactive" padding={variant === "overview" ? "md" : "sm"} className="h-full">
        <div className="flex items-start justify-between gap-3">
          <Heading className={`wrap-anywhere font-semibold leading-snug text-gray-900 dark:text-white group-hover:text-primary-dark dark:group-hover:text-indigo-300 ${variant === "overview" ? "text-lg" : "text-base"}`}>
            {title}
          </Heading>
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-primary dark:text-indigo-300">
            <ChevronRightIcon className="size-4" />
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{children}</p>
        {version && <span className="mt-3 block text-sm text-primary-dark dark:text-indigo-300">v{version}</span>}
      </Card>
    </Link>
  );
}
