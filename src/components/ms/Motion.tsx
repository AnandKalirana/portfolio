"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { startMotion } from "./motion";

/** Loads the scroll-craft engine and wires the manuscript's scroll behaviour. Renders nothing. */
export default function Motion() {
  const stop = useRef<(() => void) | null>(null);

  const start = () => {
    if (stop.current) return;
    stop.current = startMotion();
  };

  useEffect(() => {
    // Strict Mode re-runs effects in dev: restart if the engine is already on the page.
    if ((window as unknown as { ScrollCraft?: unknown }).ScrollCraft) start();
    return () => {
      stop.current?.();
      stop.current = null;
    };
  }, []);

  return <Script src="/vendor/scrollcraft.js" strategy="afterInteractive" onReady={start} />;
}
