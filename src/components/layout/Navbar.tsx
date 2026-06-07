// Navbar — fixed, clean, transparent over the page (Motto-style).
const links = [
  { href: "#mission", label: "Mission" },
  { href: "#programs", label: "Programs" },
  { href: "#impact", label: "Impact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10"
      >
        <a
          href="#hero"
          className="text-2xl font-semibold tracking-tight text-ink"
        >
          one17movement
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xl text-ink/70 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#get-involved"
          className="rounded-full bg-ink px-6 py-2.5 text-lg font-medium text-paper transition-colors hover:bg-ink/85"
        >
          Donate
        </a>
      </nav>
    </header>
  );
}
