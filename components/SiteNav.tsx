"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Logo } from "./Brand";

const links = [
  ["The alarm", "/#alarm"],
  ["The reps", "/#reps"],
  ["Exercises", "/exercises"],
  ["Questions", "/help"],
] as const;

/** Fixed floating navigation, with a more compact silhouette after leaving the top. */
export function SiteNav({ tone = "page" }: { tone?: "page" | "panel" }) {
  const nav = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => { if (menu.current) menu.current.open = false; };

  useEffect(() => {
    const update = () => {
      if (nav.current) nav.current.dataset.scrolled = String(window.scrollY > 48);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        closeMenu();
        menu.current.querySelector("summary")?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) closeMenu();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <nav
      ref={nav}
      aria-label="Main"
      data-scrolled="false"
      className={"site-nav flex items-center justify-between rounded-full pl-5 pr-2 text-fg " +
        (tone === "page" ? "bg-page" : "bg-panel")}
    >
      <Link href="/" aria-label="Qiap home" className="inline-flex min-h-12 items-center" onClick={closeMenu}>
        <Logo />
      </Link>
      <ul className="hidden items-center gap-9 text-[15px] text-fg-2 md:flex">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="site-nav__link inline-flex min-h-12 items-center transition-colors hover:text-fg">
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2">
        <Link href="/#early" className="site-nav__cta btn btn-cta btn-sm min-h-12" onClick={closeMenu}>
          Early access
        </Link>
        <details ref={menu} className="menu relative md:hidden">
          <summary aria-label="Menu" className="flex h-12 cursor-pointer items-center rounded-full border border-hair px-4 text-[14px] text-fg-2">
            Menu
          </summary>
          <ul className="site-nav__menu panel absolute right-0 top-16 w-56 border border-hair bg-panel p-3 text-[16px]">
            {links.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="flex min-h-12 items-center rounded-xl px-3 text-fg hover:bg-panel-2" onClick={closeMenu}>
                  {label}
                </Link>
              </li>
            ))}
          <li className="min-[400px]:hidden"><Link href="/#early" className="flex min-h-12 items-center px-3 text-cinnabar" onClick={closeMenu}>Early access</Link></li>
          </ul>
        </details>
      </div>
    </nav>
  );
}