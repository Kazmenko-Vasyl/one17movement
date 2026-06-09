import HomeIntro from "@/components/sections/HomeIntro";
import Hero from "@/components/sections/Hero";
import ImpactPreview from "@/components/sections/ImpactPreview";
import VerseBlock from "@/components/ui/VerseBlock";

export default function Home() {
  return (
    <>
      <HomeIntro />
      <Hero />
      {/* Mobile only: the verse lives here, below the (clean) hero. */}
      <section className="px-6 pb-16 text-center md:hidden">
        <VerseBlock className="mx-auto max-w-2xl" />
      </section>
      <ImpactPreview />
    </>
  );
}
