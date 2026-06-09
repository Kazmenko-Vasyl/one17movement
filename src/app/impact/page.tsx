import type { Metadata } from "next";
import Link from "next/link";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "Our impact — refuge, healing, and hope for children and families affected by war, most visibly through Camp Canaan.",
};

// Replace with real photos in public/camp/ and swap PhotoPlaceholder for next/image.
const gallery = [1, 2, 3, 4, 5, 6];

export default function ImpactPage() {
  return (
    <>
      {/* Impact intro */}
      <section className="px-6 pb-12 pt-36 sm:pt-44 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-ua-blue">
            Our impact
          </p>
          <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">
            Impact
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            Every gift and partnership becomes refuge, healing, and hope for
            children and families affected by war — most visibly through our
            flagship program, Camp Canaan.
          </p>
        </div>
      </section>

      {/* Camp Canaan */}
      <section className="px-6 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-ua-blue">
            Flagship program
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Camp Canaan
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            A safe place where children and families affected by war can
            experience healing, community, and the hope of the Gospel.
          </p>

          <PhotoPlaceholder
            className="mt-10 aspect-[16/9] w-full"
            label="Camp Canaan — feature photo"
          />

          <div className="mt-12 max-w-3xl space-y-6 text-lg leading-relaxed text-ink/80">
            <p>
              Camp Canaan welcomes children and families whose lives have been
              disrupted by war and displacement. For many, it is the first place
              in a long time where they can simply be kids — playing, resting,
              and being cared for in a safe, loving environment.
            </p>
            <p>
              Through games, worship, mentorship, and community, campers
              experience emotional and spiritual healing and encounter the
              message of hope found in Christ. We partner with local churches and
              ministries to make every session possible.
            </p>
          </div>

          {/* Gallery */}
          <h3 className="mt-16 text-2xl font-bold tracking-tight sm:text-3xl">
            Moments from camp
          </h3>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {gallery.map((n) => (
              <PhotoPlaceholder key={n} className="aspect-square w-full" />
            ))}
          </div>
          <p className="mt-6 text-sm text-ink/40">Photos coming soon.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 rounded-3xl bg-ink p-10 text-paper sm:p-14">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Help us keep Camp Canaan running
          </h2>
          <p className="max-w-2xl text-paper/70">
            Your gift provides safe refuge, healing, and hope for children and
            families affected by war.
          </p>
          <Link
            href="/give"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-lg font-medium text-ink transition-colors hover:bg-accent-strong"
          >
            Give
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
