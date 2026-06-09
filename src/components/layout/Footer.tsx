import Link from "next/link";

const links = [
  { href: "/mission", label: "Mission" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/give", label: "Give" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 px-6 py-16 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link
            href="/"
            className="text-2xl font-semibold tracking-tight text-ink"
          >
            one17movement
          </Link>
          <p className="mt-3 max-w-xs text-sm text-ink/60">
            Defending vulnerable children and families affected by war and
            displacement.
          </p>
        </div>
        <nav className="flex flex-col gap-3" aria-label="Footer">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ink/70 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-ink/10 pt-6 text-xs text-ink/40 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} one17movement. All rights reserved.</p>
        {/* TODO: confirm exact Vecteezy attribution (author) if on the free license */}
        <p>Family illustration via Vecteezy.</p>
      </div>
    </footer>
  );
}
