import Section from "@/components/ui/Section";

// Mission statement. (The Foundational Scripture now lives in the hero.)
export default function Mission() {
  return (
    <Section id="mission" title="Our mission">
      <div className="mt-8 max-w-3xl space-y-6 text-lg leading-relaxed text-ink/80">
        <p>
          Inspired by Isaiah 1:17, one17movement exists to defend and support
          vulnerable children and families affected by war and displacement — by
          sharing the Good News of Jesus Christ, creating safe environments for
          healing and belonging, and partnering with ministries that restore hope
          and dignity to those in need.
        </p>
        <p>
          Through camp programs, humanitarian support, and collaborative
          partnerships, we seek to protect the fatherless, strengthen families,
          and cultivate a generation that experiences spiritual, emotional, and
          community restoration.
        </p>
      </div>
    </Section>
  );
}
