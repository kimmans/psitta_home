import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ServicesSection from "@/components/services-section";
import HistorySection from "@/components/history-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import StructuredData from "@/components/structured-data";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <HistorySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
