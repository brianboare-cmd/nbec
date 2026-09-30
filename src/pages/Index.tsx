import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import VisionSection from "@/components/VisionSection";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import QuotesSection from "@/components/QuotesSection";
import ContactBanner from "@/components/ContactBanner";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSlider />
      <AboutSection />
      <VisionSection />
      <ServicesSection />
      <StatsSection />
      <QuotesSection />
      <ContactBanner />
      <Footer />
    </div>
  );
};

export default Index;
