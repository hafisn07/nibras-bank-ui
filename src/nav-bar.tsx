import type { ReactNode } from "react";
import { cn } from "./cn";

type NavLink = { href: string; label: string };

const GIST = "https://gist.github.com/hafisn07/0591a2a70a8c1052dae39934cad2346e";

// plain <a> links — nav crosses Multi-Zones boundaries
export function NavBar({
  links,
  current,
  right,
}: {
  links: NavLink[];
  current?: string;
  right?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-hair bg-surface/70 backdrop-blur-[16px]">
      <div className="mx-auto flex h-[60px] w-full max-w-5xl items-center justify-between px-6">
        <a href="/" className="flex items-center gap-[11px]">
          <span className="relative flex size-[30px] items-center justify-center rounded-[9px] bg-gradient-to-br from-brand-mid to-forest text-[15px] font-bold text-white shadow-[0_3px_10px_-2px_rgba(5,102,73,.6)]">
            N
            <span className="pointer-events-none absolute inset-0 rounded-[9px] shadow-[inset_0_1px_0_rgba(255,255,255,.25)]" />
          </span>
          <span className="text-[17px] font-semibold tracking-[-.02em] text-ink">Nibras</span>
        </a>

        <nav className="hidden items-center gap-0.5 rounded-[11px] bg-[rgba(5,46,27,.05)] p-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={current === l.href ? "page" : undefined}
              className={cn(
                "rounded-lg px-[15px] py-[7px] text-[13px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                current === l.href
                  ? "bg-surface font-semibold text-forest shadow-[0_1px_2px_rgba(5,46,27,.1)]"
                  : "font-medium text-[#5c6b63] hover:bg-surface/60 hover:text-forest",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {right}
          <a
            href={GIST}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Read the write-up on GitHub"
            title="Read the write-up on GitHub"
            className="flex size-[34px] items-center justify-center rounded-full text-forest transition-colors hover:bg-[rgba(5,46,27,.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://i.pravatar.cc/72?img=12"
            alt="Omar Haddad"
            width={34}
            height={34}
            className="size-[34px] rounded-full border-2 border-white object-cover shadow-[0_2px_6px_rgba(5,46,27,.2)]"
          />
        </div>
      </div>
    </header>
  );
}
