import { Amount } from "./amount";
import { cn } from "./cn";

export function StatCard({
  label,
  value,
  delta,
  className,
}: {
  label: string;
  value: number;
  delta?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[16px] border border-hair bg-surface p-5 shadow-[0_2px_6px_-2px_rgba(5,46,27,.08)]",
        className,
      )}
    >
      <div className="text-[11.5px] font-medium text-muted">{label}</div>
      <div className="mt-1.5 font-mono text-[22px] font-semibold tracking-[-.02em] tabular-nums text-ink">
        <Amount value={value} />
      </div>
      {delta !== undefined ? (
        <div className="mt-1.5 text-[11px] font-medium">
          <Amount value={delta} sign /> <span className="text-faint">this month</span>
        </div>
      ) : null}
    </div>
  );
}
