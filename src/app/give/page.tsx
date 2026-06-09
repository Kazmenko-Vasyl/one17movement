import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Give to one17movement — your gift brings refuge, healing, and hope to children and families affected by war.",
};

const amounts = ["$25", "$50", "$100", "$250"];

export default function GivePage() {
  return (
    <section className="px-6 pb-24 pt-36 sm:pt-44 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-[0.3em] text-ua-blue">
          Support our mission
        </p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">
          Give
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/70">
          Your gift becomes refuge, healing, and the hope of the Gospel for
          children and families affected by war and displacement — supporting
          Camp Canaan and trusted partner ministries.
        </p>

        {/* Placeholder giving options — donation processing (Stripe) coming soon */}
        <div className="mt-10 rounded-3xl border border-ink/10 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/50">
            Choose an amount
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {amounts.map((amount) => (
              <button
                key={amount}
                type="button"
                className="rounded-full border border-ink/15 px-5 py-3 text-lg font-medium text-ink transition-colors hover:border-ua-blue hover:text-ua-blue"
              >
                {amount}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="mt-6 w-full rounded-full bg-accent px-7 py-3 text-lg font-medium text-ink transition-colors hover:bg-accent-strong"
          >
            Give now
          </button>
          <p className="mt-4 text-sm text-ink/40">
            Secure online giving is coming soon. In the meantime, reach out about
            bank transfers and other ways to give.
          </p>
        </div>
      </div>
    </section>
  );
}
