import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollRevealImages from "@/components/ScrollRevealImages";
import VillaIntro from "@/components/VillaIntro";
import Packages from "@/components/Packages";
import Experience from "@/components/Experience";
import Facilities from "@/components/Facilities";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import ScrollExperience from "@/components/ScrollExperience";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <ScrollRevealImages />
      <VillaIntro />
      <Packages />
      <Experience />
      <Facilities />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <ScrollExperience />
    </main>
  );
}
