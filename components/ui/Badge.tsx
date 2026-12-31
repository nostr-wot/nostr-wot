import { HTMLAttributes } from "react";

type BadgeVariant = "primary" | "success" | "warning" | "error" | "neutral";
type BadgeSize = "sm" | "md" | "lg";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: "bg-primary/10 text-indigo-800 dark:text-indigo-300",
  success: "bg-trust-green/10 text-green-800 dark:text-green-300",
  warning: "bg-trust-yellow/10 text-amber-800 dark:text-amber-300",
  error: "bg-trust-red/10 text-red-800 dark:text-red-300",
  neutral: "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
  lg: "px-4 py-1.5 text-base",
};

export function Badge({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`
        inline-block rounded-full font-medium
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;
