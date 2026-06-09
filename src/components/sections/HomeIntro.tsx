import Link from "next/link";

// Intro band under the header (home page). Pale-blue tint that the header's
// wavy bottom dips into — carries the nonprofit messaging.
export default function HomeIntro() {
  return (
    <section className="bg-[#eef4fc]">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-28 lg:px-10">
        <p className="mb-3 text-[0.7rem] uppercase tracking-[0.2em] text-ua-blue">
          Registered nonprofit organization
        </p>
        <div className="grid gap-5 md:grid-cols-[1.1fr_1.4fr_auto] md:items-center md:gap-10">
          <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            Hope for children affected by war.
          </h2>
          <p className="text-ink/70">
            one17movement is a faith-based nonprofit bringing refuge, healing,
            and the hope of the Gospel to children and families affected by war
            and displacement.
          </p>
          <Link
            href="/get-involved"
            className="group inline-flex items-center gap-1 whitespace-nowrap font-medium text-ua-blue transition-colors hover:text-ink"
          >
            Support our mission
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
