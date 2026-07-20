import type { ReactNode } from "react";
import { cn } from "./cn";

const tones = {
  neutral: { box: "bg-[#eef2ef] text-[#374151]", dot: "" },
  success: { box: "bg-brand/10 text-brand-strong", dot: "bg-brand" },
  danger: { box: "bg-loss/10 text-loss", dot: "bg-loss" },
  warning: { box: "bg-warn/[.12] text-warn-ink", dot: "bg-warn" },
} as const;

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  const t = tones[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-medium",
        t.box,
        className,
      )}
    >
      {t.dot ? <span className={cn("size-1.5 rounded-full", t.dot)} /> : null}
      {children}
    </span>
  );
}
