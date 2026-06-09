import Typewriter from "@/components/ui/Typewriter";

const VERSE =
  "“Learn to do good; seek justice, correct oppression; bring justice to the fatherless, plead the widow’s cause.”";

// The Isaiah 1:17 verse (types in) + attribution + guiding line.
// The invisible copy reserves the final height so the layout doesn't jump while
// typing. The guiding line is desktop-only (hidden on mobile).
export default function VerseBlock({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="relative font-serif text-xl italic leading-snug sm:text-2xl md:text-3xl">
        <span className="invisible" aria-hidden="true">
          {VERSE}
        </span>
        <Typewriter
          as="blockquote"
          text={VERSE}
          startDelay={300}
          speed={40}
          className="absolute inset-0 text-ink"
        />
      </div>
      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-ua-blue">
        Isaiah 1:17
      </p>
      <p className="mt-4 hidden text-ink/60 md:block">
        This verse guides the organization’s mission to defend vulnerable
        children and support families affected by war and displacement.
      </p>
    </div>
  );
}
