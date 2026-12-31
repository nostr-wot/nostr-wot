import { useId, type AriaAttributes, type ReactNode } from "react";

export interface FieldProps extends Pick<AriaAttributes, "aria-invalid" | "aria-describedby"> {
  id?: string;
  name?: string;
  required?: boolean;
  label?: string;
  hint?: string;
  error?: string;
  className?: string;
}

type ControlProps = Pick<FieldProps, "id" | "aria-invalid" | "aria-describedby" | "className">;

/** Shared label, feedback and native control attributes for text fields. */
export function Field({
  id, name, label, required, hint, error, className, children,
  "aria-describedby": describedBy, "aria-invalid": invalid,
}: FieldProps & { children: (props: ControlProps) => ReactNode }) {
  const generatedId = useId();
  const controlId = id || name || generatedId;
  const message = error || hint;
  const messageId = message ? `${controlId}-${error ? "error" : "hint"}` : undefined;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={controlId} className="block text-sm font-medium mb-2 text-gray-900 dark:text-gray-100">
          {label}
          {required && <span aria-hidden="true" className="text-trust-red ml-1">*</span>}
        </label>
      )}
      {children({
        id: controlId,
        "aria-invalid": error ? true : invalid,
        "aria-describedby": [describedBy, messageId].filter(Boolean).join(" ") || undefined,
        className: [
          "w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100",
          "placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:ring-2 focus:border-transparent",
          "outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed",
          error ? "border-trust-red focus:ring-trust-red" : "border-gray-500 focus:ring-primary",
          className,
        ].filter(Boolean).join(" "),
      })}
      {message && (
        <p id={messageId} role={error ? "alert" : undefined}
          className={`mt-1 text-sm ${error ? "text-red-700 dark:text-red-400" : "text-gray-600 dark:text-gray-300"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
