import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.scss";
import clsx from "clsx";

type ButtonProps = {
  className?: string;
  variant?: "icon" | "default";
  children?: ReactNode;
  disabled?: boolean;
} & HTMLAttributes<HTMLButtonElement>;

export function Button({
  className,
  variant = "default",
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(styles[variant], className)}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
