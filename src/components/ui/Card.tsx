import type { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent">{children}</div>;
}
