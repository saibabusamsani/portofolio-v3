import type { MouseEvent, ReactNode } from "react";

/** Glass card with a gradient border + soft light that follows the cursor. */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`group relative h-full overflow-hidden rounded-2xl bg-white/10 p-px transition-transform duration-500 hover:-translate-y-1.5 ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x,50%) var(--y,50%), rgba(170,54,124,.7), rgba(74,47,189,.45) 40%, transparent 70%)" }}
      />
      <div className="relative h-full rounded-[15px] bg-surface/85 p-6 backdrop-blur-xl">
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "radial-gradient(260px circle at var(--x,50%) var(--y,50%), rgba(255,255,255,.08), transparent 70%)" }}
        />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}
