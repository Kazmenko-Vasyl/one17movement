// Hero — slogan (serif) + self-drawing family line-art + the "one17movement"
// wordmark that types in, with the Foundational Scripture right beneath it.
import FamilyLineArt from "@/components/ui/FamilyLineArt";
import Typewriter from "@/components/ui/Typewriter";
import VerseBlock from "@/components/ui/VerseBlock";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="one17movement"
      className="relative flex flex-col items-center overflow-x-hidden bg-paper px-6 pb-4 pt-0 text-center sm:py-14"
    >
      <div className="flex w-full max-w-4xl flex-col items-center text-center">
        {/* Family line-art — smaller on mobile, full size on desktop */}
        <FamilyLineArt className="mx-auto w-full max-w-xs text-ink sm:max-w-xl" />

        {/* Wordmark — types in letter by letter, digits in accent */}
        <Typewriter
          text="one17movement"
          startDelay={300}
          speed={70}
          className="mt-4 min-h-[1.1em] text-[clamp(1.5rem,8.5vw,9rem)] font-bold leading-none tracking-tight text-ink sm:mt-8"
        />

        {/* Bible verse — desktop only (typed). On mobile the hero stays clean
            and the verse appears in a section below the hero (see app/page.tsx). */}
        <VerseBlock className="mt-8 hidden max-w-2xl md:block" />
      </div>
    </section>
  );
}
