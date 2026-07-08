import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Services from "@/components/Services";
import Cases from "@/components/Cases";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import TechStack from "@/components/TechStack";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Problems />
        <Services />
        <Cases />
        <Process />
        <Pricing />
        <TechStack />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
