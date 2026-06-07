import Section from "@/components/ui/Section";

const phases = [
  {
    label: "Past",
    body: "Members of our founding team have been actively involved in supporting ministry efforts connected to Camp Canaan and related Ukrainian outreach — organizing support for children affected by war, participating in ministry planning, and building relationships with churches and individuals committed to spiritual and humanitarian assistance. These early efforts revealed the need for a structured organization to coordinate resources, strengthen partnerships, and sustain long-term support for vulnerable children and families.",
  },
  {
    label: "Present",
    body: "We are formally establishing our nonprofit structure and mission framework while continuing to support Camp Canaan and related ministries. Current efforts include strengthening partnerships with ministry leaders, growing a network of supporters, and preparing the governance and operational structures needed for responsible stewardship — while identifying new ways to provide spiritual encouragement, safe community, and practical support to children and families affected by war and displacement.",
  },
  {
    label: "Planned",
    body: "We plan to expand our impact by strengthening the Camp Canaan ministry model and exploring opportunities to launch additional camps and restorative programs. Future activities will focus on partnering with churches and humanitarian organizations, organizing volunteers, and mobilizing financial support to sustain programs that provide refuge, mentorship, and spiritual formation — cultivating safe places where children and families can heal, belong, and encounter the hope of the Gospel.",
  },
];

export default function Activities() {
  return (
    <Section id="activities" eyebrow="Our story" title="What we’re doing">
      <div className="mt-12 space-y-12">
        {phases.map((phase) => (
          <div
            key={phase.label}
            className="grid gap-2 border-t border-ink/10 pt-8 md:grid-cols-[200px_1fr] md:gap-8"
          >
            <h3 className="text-sm uppercase tracking-[0.3em] text-ink/50">
              {phase.label}
            </h3>
            <p className="max-w-3xl text-lg leading-relaxed text-ink/80">
              {phase.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
