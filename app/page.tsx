import Community from "@/components/Community";
import Features from "@/components/Features";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Screenshots from "@/components/Screenshots";
import TrailerSection from "@/components/TrailerSection";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <TrailerSection />
        <Screenshots />
        <Community />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
