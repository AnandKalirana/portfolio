"use client";

import { Children, useRef, useState } from "react";

const Arrow = ({ dir }: { dir: "prev" | "next" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

/** Coverflow-style carousel: the active card sits in the middle, neighbours peek out at the sides. */
export default function ProjectCarousel({ children, labels }: { children: React.ReactNode; labels: string[] }) {
  const items = Children.toArray(children);
  const [i, setI] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const last = items.length - 1;
  const go = (n: number) => setI(Math.max(0, Math.min(last, n)));

  return (
    <div
      className="cf"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        else if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      <div
        className="cf-view"
        onPointerDown={(e) => {
          start.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const s = start.current;
          start.current = null;
          if (!s) return;
          const dx = e.clientX - s.x;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(i + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="cf-track" style={{ "--i": i } as React.CSSProperties}>
          {items.map((child, k) => (
            <div
              key={k}
              className="cf-slide"
              style={{ "--k": k } as React.CSSProperties}
              role="group"
              aria-roledescription="slide"
              aria-label={`${k + 1} of ${items.length}: ${labels[k] ?? ""}`}
              aria-hidden={k === i ? undefined : true}
              inert={k === i ? undefined : true}
              onClick={k === i ? undefined : () => go(k)}
            >
              {child}
            </div>
          ))}
        </div>
      </div>
      <div className="cf-nav">
        <button className="cf-arrow" type="button" aria-label="Previous project" onClick={() => go(i - 1)} disabled={i === 0}>
          <Arrow dir="prev" />
        </button>
        <div className="cf-dots">
          {items.map((_, k) => (
            <button key={k} type="button" aria-label={`Show ${labels[k] ?? `project ${k + 1}`}`} aria-current={k === i ? "true" : undefined} onClick={() => go(k)} />
          ))}
        </div>
        <button className="cf-arrow" type="button" aria-label="Next project" onClick={() => go(i + 1)} disabled={i === last}>
          <Arrow dir="next" />
        </button>
      </div>
      <p className="cf-hint" aria-live="polite">
        Swipe, click, or use arrow keys
      </p>
    </div>
  );
}
