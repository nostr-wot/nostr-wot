import type { ReactNode } from "react";
import { Link } from "@/i18n/routing";
import { Card, focusRing } from "@/components/ui";
import { ChevronRightIcon } from "@/components/icons";

type DocLinkCardProps = {
  href: string;
  title: string;
  children: ReactNode;
  variant?: "overview" | "topic" | "package";
  version?: string;
};

export function DocLinkCard({ href, title, children, variant = "topic", version }: DocLinkCardProps) {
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
