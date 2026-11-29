"use client";

import { useEffect } from "react";

export function PointerLight() {
  useEffect(() => {
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let active: HTMLElement | null = null;
    function clear() {
      active?.removeAttribute("data-lit");
      active = null;
    }
    function move(event: PointerEvent) {
      if (!allowed.matches || !(event.target instanceof Element)) { clear(); return; }
      const panel = event.target.closest<HTMLElement>(".forge-console, .route-tile, .forge-panel, .forge-page-heading");
      if (panel !== active) clear();
      if (!panel) return;
      const box = panel.getBoundingClientRect();
      panel.style.setProperty("--light-x", (event.clientX - box.left) + "px");
      panel.style.setProperty("--light-y", (event.clientY - box.top) + "px");
      panel.setAttribute("data-lit", "");
      active = panel;
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", clear);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", clear);
      clear();
    };
  }, []);
  return null;
}
