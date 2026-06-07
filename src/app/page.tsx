import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Mission from "@/components/sections/Mission";
import Goals from "@/components/sections/Goals";
import Activities from "@/components/sections/Activities";
import GetInvolved from "@/components/sections/GetInvolved";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Mission />
        <Goals />
        <Activities />
        <GetInvolved />
      </main>
      <Footer />
    </>
  );
}
