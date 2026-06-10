import Hero from "@/components/Hero";
import Schedule from "@/components/Schedule";
import HowItWorks from "@/components/HowItWorks";
import Products from "@/components/Products";
import StoreFinder from "@/components/StoreFinder";
import PartnerLogos from "@/components/PartnerLogos";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Schedule />
      <HowItWorks />
      <Products />
      <StoreFinder />
      <PartnerLogos />
      <Footer />
    </main>
  );
}
