import Link from "next/link";
import Section from "@/components/ui/Section";

// Get involved — volunteer / partner CTA. ("Give" handles donations.)
export default function GetInvolved() {
  return (
    <Section id="get-involved" className="bg-ink text-paper">
      <p className="text-xs uppercase tracking-[0.3em] text-paper/50">
        Stand with us
      </p>
      <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
        Defend the fatherless. Strengthen families. Restore hope.
      </h2>
      <p className="mt-6 max-w-2xl text-lg text-paper/70">
        Your support helps provide Gospel-centered refuge through Camp Canaan and
        trusted partner ministries serving children and families affected by war
        and displacement.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/give"
          className="rounded-full bg-accent px-7 py-3 text-lg font-medium text-ink transition-colors hover:bg-accent-strong"
        >
          Give
        </Link>
        <a
          href="#"
          className="rounded-full border border-paper/30 px-7 py-3 text-lg font-medium text-paper transition-colors hover:bg-paper/10"
        >
          Partner with us
        </a>
      </div>
    </Section>
  );
}
