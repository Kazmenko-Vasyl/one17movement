import Link from "next/link";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

// Impact preview (home page) — photos + link to the full /impact page.
export default function ImpactPreview() {
  return (
    <section className="px-6 py-20 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-ua-blue">
              Our impact
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Refuge, healing, and hope
            </h2>
          </div>
          <Link
            href="/impact"
            className="group inline-flex items-center gap-2 whitespace-nowrap text-lg font-medium text-ua-blue transition-colors hover:text-ink"
          >
            See our impact
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          Through Camp Canaan and trusted partner ministries, your support brings
          safe places, healing, and the hope of the Gospel to children and
          families affected by war.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <PhotoPlaceholder className="aspect-[4/3] w-full" label="Photo" />
          <PhotoPlaceholder className="aspect-[4/3] w-full" label="Photo" />
          <div className="hidden sm:block">
            <PhotoPlaceholder className="aspect-[4/3] w-full" label="Photo" />
          </div>
        </div>
      </div>
    </section>
  );
}
