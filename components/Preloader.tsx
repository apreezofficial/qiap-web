"use client";

import { useEffect, useRef } from "react";

/** Decorative signature intro; CSS dismisses it even if hydration fails. */
export function Preloader() {
  const curtain = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = curtain.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => { element.hidden = true; };
    const onPreference = () => { if (reduced.matches) finish(); };
    const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) finish(); };
    onPreference();
    const timeout = window.setTimeout(finish, 2800);
    window.addEventListener("keydown", finish, { capture: true });
    window.addEventListener("pointerdown", finish, { capture: true });
    window.addEventListener("pageshow", onPageShow);
    reduced.addEventListener("change", onPreference);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("keydown", finish, { capture: true });
      window.removeEventListener("pointerdown", finish, { capture: true });
      window.removeEventListener("pageshow", onPageShow);
      reduced.removeEventListener("change", onPreference);
    };
  }, []);

  return (
    <div ref={curtain} className="brand-preloader" aria-hidden="true">
      <div className="brand-preloader__lockup">
        <svg className="brand-preloader__word" viewBox="0 0 256 144" fill="none">
          <g className="brand-preloader__letters">
            <text x="34" y="104" className="brand-preloader__letter brand-preloader__letter--q">q</text>
            <text x="90" y="104" className="brand-preloader__letter brand-preloader__letter--i">i</text>
            <text x="109" y="104" className="brand-preloader__letter brand-preloader__letter--a">a</text>
            <text x="162" y="104" className="brand-preloader__letter brand-preloader__letter--p">p</text>
          </g>
        </svg>
        <p className="brand-preloader__tagline">Wake up. Prove it.</p>
        <span className="brand-preloader__horizon" />
      </div>
    </div>
  );
}