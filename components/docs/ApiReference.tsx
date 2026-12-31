import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { InlineCode } from "@/components/ui";

const methodStyles = {
  GET: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  POST: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  PUT: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  DELETE: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export function Endpoint({ id, method, path, description, children }: {
  id: string;
  method: keyof typeof methodStyles;
  path: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="mb-10 scroll-mt-24 pb-6 border-b border-gray-200 dark:border-gray-800">
      <h3 className="flex flex-wrap items-center gap-3 mb-3">
        <span className={`px-2 py-1 text-xs font-bold rounded ${methodStyles[method]}`}>{method}</span>
        <code className="min-w-0 break-all text-lg font-semibold">{path}</code>
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
      {children}
    </section>
  );
}

type ConfigRow = { variable: string; default: string; description: string };

export async function ConfigurationTable({ rows }: { rows: ConfigRow[] }) {
  const t = await getTranslations("oracle.configuration.table");
  return (
    <div className="not-prose overflow-x-auto my-6">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-gray-300 dark:border-gray-700">
            {["variable", "default", "description"].map(key => (
              <th key={key} scope="col" className="text-left py-2 pr-4 font-semibold">{t(key)}</th>
            ))}
          </tr>
        </thead>
        <tbody className="align-top divide-y divide-gray-200 dark:divide-gray-800">
          {rows.map(row => (
            <tr key={row.variable}>
              <th scope="row" className="py-2 pr-4 text-left font-normal"><InlineCode>{row.variable}</InlineCode></th>
              <td className="py-2 pr-4 font-mono wrap-anywhere">{row.default}</td>
              <td className="py-2 min-w-40 text-gray-600 dark:text-gray-400">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
