import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Mission from "@/components/sections/Mission";
import Programs from "@/components/sections/Programs";
import Impact from "@/components/sections/Impact";
import GetInvolved from "@/components/sections/GetInvolved";

// Placeholder home page — structure only. Real design/content added next.
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Mission />
        <Programs />
        <Impact />
        <GetInvolved />
      </main>
      <Footer />
    </>
  );
}
