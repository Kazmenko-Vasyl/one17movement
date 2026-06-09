"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Navbar — fixed, white, wavy bottom edge. Text links + a prominent "Give"
// button. Mobile uses a hamburger + full-screen menu.
const links = [
  { href: "/", label: "Home" },
  { href: "/mission", label: "Mission" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/get-involved", label: "Get Involved" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="relative z-50 bg-paper">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10"
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="font-serif text-2xl font-semibold tracking-tight text-ua-blue"
          >
            Isaiah 1:17
          </Link>

          {/* Desktop links + Give */}
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-lg transition-colors hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-ua-blue after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    active ? "text-ink after:scale-x-100" : "text-ink/70"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/give"
              className="rounded-full bg-accent px-5 py-2.5 text-lg font-medium text-ink transition-colors hover:bg-accent-strong"
            >
              Give
            </Link>
          </div>

          {/* Hamburger (mobile only) */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-0.5 w-7 bg-ink transition-transform duration-300 ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-7 bg-ink transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-7 bg-ink transition-transform duration-300 ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </div>

      {/* Wavy bottom edge */}
      <svg
        className="relative z-50 block h-5 w-full text-paper sm:h-6"
        viewBox="0 0 1440 24"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0,0 H1440 V10 C1320,22 1200,22 1080,12 C960,2 840,2 720,12 C600,22 480,22 360,12 C240,2 120,2 0,12 Z" />
      </svg>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-40 bg-paper transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-3xl font-medium text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/give"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-accent px-8 py-3 text-2xl font-medium text-ink"
          >
            Give
          </Link>
        </div>
      </div>
    </header>
  );
}
