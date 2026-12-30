import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type Ref } from "react";
import { Link } from "@/i18n/routing";

const variants = {
  primary: "btn btn-primary",
  secondary: "btn btn-secondary",
  outline: "btn btn-outline",
  ghost: "btn btn-ghost bg-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white",
  white: "btn bg-white text-primary-dark hover:bg-gray-100",
  "white-outline": "btn btn-white-outline bg-white/20 text-white hover:bg-white/30",
};

const sizes = { sm: "btn-sm", md: "", lg: "btn-lg" };

interface ActionProps {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  children: React.ReactNode;
}

type NativeButton = ActionProps & ButtonHTMLAttributes<HTMLButtonElement> & {
  as?: "button";
  href?: never;
};

export type LinkButtonProps = ActionProps & AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

export type ButtonProps = NativeButton | (LinkButtonProps & { as: "link"; external?: boolean });

function buttonClasses({ variant = "primary", size = "md", className }: ActionProps & { className?: string }) {
  return [variants[variant], sizes[size], className].filter(Boolean).join(" ");
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const className = buttonClasses(props);
    if (props.as === "link") {
      const { as, external, variant, size, ...link } = props;
      const anchorRef = ref as Ref<HTMLAnchorElement>;
      return external
        ? <a {...link} ref={anchorRef} className={className} target="_blank" rel="noopener noreferrer" />
        : <Link {...link} ref={anchorRef} className={className} />;
    }

    const { as, variant, size, ...button } = props;
    return <button {...button} ref={ref as Ref<HTMLButtonElement>} className={className} />;
  }
);

export default Button;
