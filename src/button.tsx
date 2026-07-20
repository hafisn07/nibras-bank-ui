import type { ComponentProps } from "react";
import { cn } from "./cn";

const variants = {
  default:
    "bg-gradient-to-br from-brand-mid to-brand-strong text-white shadow-[0_6px_16px_-6px_rgba(5,102,73,.6)] hover:shadow-[0_8px_18px_-6px_rgba(5,102,73,.75)] hover:brightness-[1.04] focus-visible:ring-2 focus-visible:ring-brand/40 disabled:bg-line disabled:[background-image:none] disabled:text-faint disabled:shadow-none",
  outline:
    "border border-line bg-surface text-forest hover:border-brand-mid hover:bg-brand/5 focus-visible:ring-2 focus-visible:ring-brand/40 disabled:text-faint",
  ghost:
    "text-brand-mid hover:bg-brand/10 focus-visible:ring-2 focus-visible:ring-brand/40 disabled:text-faint",
} as const;

export function Button({
  className,
  variant = "default",
  ...props
}: ComponentProps<"button"> & { variant?: keyof typeof variants }) {
  return (
    <button
      className={cn(
        "inline-flex h-[42px] items-center justify-center rounded-[10px] px-5 text-[13px] font-semibold outline-none transition-[filter,background,border-color,box-shadow] disabled:pointer-events-none",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
