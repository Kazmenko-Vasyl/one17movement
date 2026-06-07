// Hero — a self-drawing line-art kid above the "one17movement" wordmark,
// which types in letter by letter. Clean black & white + a yellow accent.
import FamilyLineArt from "@/components/ui/FamilyLineArt";
import Typewriter from "@/components/ui/Typewriter";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="one17movement"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-paper px-6"
    >
      <div className="flex w-full max-w-4xl flex-col items-center text-center">
        {/* Family line-art — self-draws as one continuous line */}
        <FamilyLineArt className="w-full max-w-2xl text-ink" />

        {/* Wordmark — types in letter by letter, digits in accent */}
        <Typewriter
          text="one17movement"
          startDelay={300}
          speed={70}
          className="mt-8 min-h-[1.1em] text-[clamp(2.5rem,11vw,9rem)] font-bold leading-none tracking-tight text-ink"
        />

        <p
          className="rise mt-6 text-xs uppercase tracking-[0.35em] text-ink/50 sm:text-sm"
          style={{ animationDelay: "1.4s" }}
        >
          Lifting each other up
        </p>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-[0.65rem] uppercase tracking-[0.3em] text-ink/40">
          Scroll
        </span>
        <span className="h-10 w-px bg-ink/20" />
      </div>
    </section>
  );
}
