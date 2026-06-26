import StickyNav from "@/components/StickyNav";
import HeroSection from "@/components/HeroSection";
import BrandSection from "@/components/BrandSection";
import DeveloperSection from "@/components/DeveloperSection";
import DesignersSection from "@/components/DesignersSection";
import LocationSection from "@/components/LocationSection";
import InvestmentSection from "@/components/InvestmentSection";
import MarketDataSection from "@/components/MarketDataSection";
import SurveySection from "@/components/SurveySection";
import ScarcitySection from "@/components/ScarcitySection";
import FacilitiesSection from "@/components/FacilitiesSection";
import ProductSection from "@/components/ProductSection";
import MapleReserveSection from "@/components/MapleReserveSection";
import LifestyleSection from "@/components/LifestyleSection";
import InvestorSection from "@/components/InvestorSection";
import CountdownTimer from "@/components/CountdownTimer";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <StickyNav />
      <HeroSection />
      <BrandSection />
      <DeveloperSection />
      <DesignersSection />
      <LocationSection />
      <FacilitiesSection />
      <ProductSection />
      {/* <MapleReserveSection /> */}
      <InvestmentSection />
      <MarketDataSection />
      <SurveySection />
      <ScarcitySection />
      <LifestyleSection />
      <InvestorSection />
      {/* <CountdownTimer /> */}
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
