"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/experts", label: "Experts" },
  { href: "/#pricing", label: "Pricing" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.split("#")[0]);
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8 sm:py-4">
          <Link href="/" className="text-lg font-bold tracking-tight text-stone-900 sm:text-xl">
            Fit100x
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`py-2 transition hover:text-stone-900 ${isActive(href) ? "text-stone-900 font-medium" : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Hamburger - mobile only */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 md:hidden"
            aria-label="Open menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu overlay + panel */}
      <div
        className="fixed inset-0 z-40 md:hidden"
        aria-hidden={!open}
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-stone-900/50 transition-opacity duration-300 ease-out"
          style={{ opacity: open ? 1 : 0 }}
          onClick={() => setOpen(false)}
          aria-hidden
        />

        {/* Panel - slide from right */}
        <div
          className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl transition-transform duration-300 ease-out"
          style={{ transform: open ? "translateX(0)" : "translateX(100%)" }}
        >
          <div className="flex items-center justify-between border-b border-stone-200 px-4 py-4">
            <span className="text-lg font-bold text-stone-900">Menu</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-stone-600 transition hover:bg-stone-100 hover:text-stone-900"
              aria-label="Close menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col px-4 py-6">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3 text-base font-medium transition ${isActive(href) ? "bg-stone-100 text-stone-900" : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
