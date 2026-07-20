import { cn } from "./cn";

const formatter = new Intl.NumberFormat("en-AE", {
  style: "currency",
  currency: "AED",
  minimumFractionDigits: 2,
});

export function Amount({
  value,
  sign = false,
  className,
}: {
  value: number;
  sign?: boolean;
  className?: string;
}) {
  const color = sign ? (value >= 0 ? "text-gain" : "text-loss") : "";
  const prefix = sign && value > 0 ? "+" : "";
  return (
    <span className={cn("font-mono tabular-nums", color, className)}>
      {prefix}
      {formatter.format(value)}
    </span>
  );
}
