import Section from "@/components/ui/Section";

type Goal = { title: string; body: string };

const present: Goal[] = [
  {
    title: "Provide Gospel-centered refuge through Camp Canaan",
    body: "Support and expand the ministry of Camp Canaan as a safe place where children and families affected by war can experience healing, community, and the message of hope found in Christ.",
  },
  {
    title: "Build strategic partnerships with aligned ministries",
    body: "Develop relationships with churches, humanitarian organizations, and Ukrainian ministries to strengthen collaborative efforts that support vulnerable children and families.",
  },
  {
    title: "Establish transparent stewardship of resources",
    body: "Receive and responsibly distribute donations to support Camp Canaan and other trusted ministries serving war-affected communities.",
  },
];

const future: Goal[] = [
  {
    title: "Expand the camp ministry model",
    body: "Develop additional camp programs or locations that provide safe environments for spiritual formation, emotional healing, and leadership development for children and youth.",
  },
  {
    title: "Grow a global support network",
    body: "Build an international community of volunteers, donors, churches, and partners who actively participate in defending vulnerable children and supporting restoration efforts.",
  },
  {
    title: "Launch broader humanitarian & family support",
    body: "Develop programs that provide ongoing care, mentorship, and practical support for children and families impacted by conflict and displacement.",
  },
];

function GoalList({
  label,
  items,
  accentClass,
}: {
  label: string;
  items: Goal[];
  accentClass: string;
}) {
  return (
    <div>
      <h3 className="mb-8 text-sm uppercase tracking-[0.3em] text-ink/50">
        {label}
      </h3>
      <ol className="space-y-10">
        {items.map((item, i) => (
          <li key={item.title} className="flex gap-5">
            <span className={`text-xl font-semibold ${accentClass}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h4 className="text-xl font-semibold text-ink">{item.title}</h4>
              <p className="mt-2 text-ink/70">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Goals() {
  return (
    <Section id="goals" eyebrow="What we’re working toward" title="Our goals">
      <div className="mt-12 grid gap-16 md:grid-cols-2">
        <GoalList label="Present" items={present} accentClass="text-accent-strong" />
        <GoalList label="Future" items={future} accentClass="text-ua-blue" />
      </div>
    </Section>
  );
}
