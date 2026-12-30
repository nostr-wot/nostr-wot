import { ChevronDownIcon } from "@/components/icons";
import { focusRing } from "./focus-ring";

export interface AccordionItem {
  question: string;
  answer: string;
  /** If true, answer is rendered as HTML instead of plain text */
  richAnswer?: boolean;
}

export function AccordionList({ items, variant = "cards" }: {
  items: AccordionItem[];
  variant?: "cards" | "rows";
}) {
  const rows = variant === "rows";
  return (
    <div className={rows ? "divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800" : "mx-auto max-w-3xl space-y-3"}>
      {items.map(item => (
        <details
          key={item.question}
          className={`animated-disclosure group ${rows ? "" : "rounded-xl border border-gray-200 bg-white dark:border-gray-700/50 dark:bg-gray-800/50"}`}
        >
          <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 hover:text-primary-dark dark:hover:text-indigo-300 ${rows ? "" : "px-5"} ${focusRing}`}>
            <h3 className="font-semibold">{item.question}</h3>
            <ChevronDownIcon className="size-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180 dark:text-gray-400" />
          </summary>
          <div className={`pb-5 leading-relaxed text-gray-600 dark:text-gray-300 ${rows ? "pr-6" : "px-5"}`}>
            {item.richAnswer ? (
              <div
                className="prose-sm [&_a]:text-primary-dark [&_a]:hover:underline dark:[&_a]:text-indigo-300 [&_strong]:text-gray-700 dark:[&_strong]:text-gray-300"
                dangerouslySetInnerHTML={{ __html: item.answer }}
              />
            ) : <p>{item.answer}</p>}
          </div>
        </details>
      ))}
    </div>
  );
}
