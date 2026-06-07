// Hero — slogan (serif) + self-drawing family line-art + the "one17movement"
// wordmark that types in, with the Foundational Scripture right beneath it.
import FamilyLineArt from "@/components/ui/FamilyLineArt";
import Typewriter from "@/components/ui/Typewriter";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="one17movement"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-paper px-6 pb-20 pt-28"
    >
      <div className="flex w-full max-w-4xl flex-col items-center text-center">
        {/* Slogan — serif, with alternating yellow/blue separators */}
        <div
          className="rise mb-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-serif text-xl text-ink/80 sm:text-2xl"
          style={{ animationDelay: "0.2s" }}
        >
          <span>Do good</span>
          <span className="text-accent-strong">·</span>
          <span>Seek justice</span>
          <span className="text-ua-blue">·</span>
          <span>Defend the fatherless</span>
          <span className="text-accent-strong">·</span>
          <span>Stand for the vulnerable</span>
        </div>

        {/* Family line-art — self-draws as one continuous line */}
        <FamilyLineArt className="w-full max-w-xl text-ink" />

        {/* Wordmark — types in letter by letter, digits in accent */}
        <Typewriter
          text="one17movement"
          startDelay={300}
          speed={70}
          className="mt-8 min-h-[1.1em] text-[clamp(1.5rem,9.5vw,9rem)] font-bold leading-none tracking-tight text-ink"
        />

        {/* Bible verse — types in like the wordmark. The invisible copy
            reserves the final height so the layout doesn't jump while typing. */}
        <div className="mt-5 max-w-2xl">
          <div className="relative font-serif text-2xl italic leading-snug sm:text-3xl">
            <span className="invisible" aria-hidden="true">
              “Learn to do good; seek justice, correct oppression; bring justice
              to the fatherless, plead the widow’s cause.”
            </span>
            <Typewriter
              as="blockquote"
              text="“Learn to do good; seek justice, correct oppression; bring justice to the fatherless, plead the widow’s cause.”"
              startDelay={300}
              speed={40}
              className="absolute inset-0 text-ink"
            />
          </div>
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-ua-blue">
            Isaiah 1:17
          </p>
          <p className="mt-4 text-ink/60">
            This verse guides the organization’s mission to defend vulnerable
            children and support families affected by war and displacement.
          </p>
        </div>
      </div>
    </section>
  );
}
