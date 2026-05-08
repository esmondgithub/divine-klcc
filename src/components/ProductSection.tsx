import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Home, Cpu, Wrench, Ruler } from "lucide-react";
import buildingPlanImg from "@/assets/building-plan.jpg";
import floorPlanImg from "@/assets/floor-plan.jpg";
import kitchenImg from "@/assets/kitchen-cabinet.jpg";
import showUnitImg from "@/assets/show-unit.jpg";
import typeA1Img from "@/assets/type-a1.jpg";
import typeB3Img from "@/assets/type-b3-dual-key.jpg";

const unitTypes = [
  { type: "Type A – A5", size: "507 – 522 sq ft", config: "Studio / 1 Bedroom" },
  { type: "Type B – B6", size: "645 – 712 sq ft", config: "1+1 Bed / Dual-Key" },
  { type: "Type C – C1", size: "971 – 974 sq ft", config: "2 Bedrooms" },
  { type: "Type D", size: "1,306 sq ft", config: "3 Bedrooms" },
  { type: "Type G", size: "7,620 sq ft", config: "Penthouse" },
];

const finishes = [
  { label: "Tiles", brand: "Feruni" },
  { label: "Sanitary & Fittings", brand: "Haustern" },
  { label: "Kitchen Cabinets", brand: "Signature" },
  { label: "Air Conditioning", brand: "Panasonic" },
  { label: "Worktops", brand: "Premium Quartz Stone" },
  { label: "Hardware", brand: "Häfele" },
];

const smartFeatures = [
  "Motion-activated nighttime lighting",
  "Lighting scene control",
  "Smart switches & kiosk panel",
  "Smart delivery robot",
  "Smart TV integration",
  "Curtain automation",
];

const projectDetails = [
  { label: "Developer", value: "Sinaran Urusjuta Sdn Bhd (Chin Hin Group)" },
  { label: "Location", value: "Jalan Saloma, Kuala Lumpur" },
  { label: "Land Size", value: "1.88 acres" },
  { label: "Land Tenure", value: "Leasehold (Commercial)" },
  { label: "Development", value: "1 Block Serviced Apartment" },
  { label: "Maintenance", value: "Est. RM0.68 psf (incl. sinking fund)" },
  { label: "Completion", value: "Estimated 2031" },
  { label: "Certification", value: "GreenCert Certified" },
];

const ProductSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="product" className="scroll-mt-24 bg-secondary/30 px-6 py-24 md:scroll-mt-28 md:py-32">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body text-center mb-4">
          Product Information
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-4">
          Crafted for{" "}
          <span className="text-gold-gradient">Modern Luxury Living</span>
        </h2>
        <p className="text-champagne/70 text-lg font-body font-light text-center max-w-3xl mx-auto mb-16 leading-relaxed">
          Every unit is delivered <span className="text-gold font-medium">fully furnished</span> — move in with nothing but your luggage. Premium fittings, smart home features, and designer finishes come standard.
        </p>

        {/* Show Unit - Full Width Hero */}
        <div className="overflow-hidden mb-12">
          <img src={showUnitImg} alt="DIVINE KLCC show unit with luxurious bedroom and Petronas Twin Towers view" loading="lazy" width={1920} height={1080} className="w-full h-72 md:h-[28rem] object-cover hover:scale-105 transition-transform duration-700" />
          <p className="text-champagne/50 font-body text-xs mt-2 text-center italic">Show Unit — Artist's Impression</p>
        </div>

        {/* Building Plan & Floor Plan Images */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="overflow-hidden">
            <img src={buildingPlanImg} alt="DIVINE KLCC building elevation plan showing Sky Bar, Sky Facilities, and Facility Decks" loading="lazy" width={1920} height={1080} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
            <p className="text-champagne/50 font-body text-xs mt-2 text-center">Building Elevation</p>
          </div>
          <div className="overflow-hidden">
            <img src={floorPlanImg} alt="DIVINE KLCC floor plan layout showing unit types" loading="lazy" width={1920} height={1080} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
            <p className="text-champagne/50 font-body text-xs mt-2 text-center">Floor Plan — Low Zone</p>
          </div>
        </div>

        {/* Unit Types */}
        <div className="border border-border p-8 md:p-10 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Ruler className="w-5 h-5 text-gold" />
            <p className="text-gold tracking-[0.2em] uppercase text-xs font-body">
              Unit Types & Built-Up Sizes
            </p>
          </div>
          <div className="grid gap-3">
            {unitTypes.map((u, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 border border-border/50 hover:border-gold/20 transition-colors"
              >
                <div>
                  <p className="font-heading text-sm font-semibold">{u.type}</p>
                  <p className="text-champagne/50 font-body text-xs">{u.config}</p>
                </div>
                <p className="text-gold font-heading font-semibold text-sm">{u.size}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Unit Layout Plans */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="overflow-hidden bg-[hsl(var(--secondary))]">
            <img src={typeA1Img} alt="Type A1 unit layout — 537 sq ft, 1+1 Bedrooms, 2 Bathrooms" loading="lazy" width={1920} height={1080} className="w-full h-auto object-contain" />
            <p className="text-champagne/50 font-body text-xs mt-2 text-center pb-2">Type A1 — 537 sq ft</p>
          </div>
          <div className="overflow-hidden bg-[hsl(var(--secondary))]">
            <img src={typeB3Img} alt="Type B3 Dual-Key unit layout — 682 sq ft, 2 Bedrooms, 2 Bathrooms" loading="lazy" width={1920} height={1080} className="w-full h-auto object-contain" />
            <p className="text-champagne/50 font-body text-xs mt-2 text-center pb-2">Type B3 (Dual-Key) — 682 sq ft</p>
          </div>
        </div>

        {/* Kitchen Cabinet Image */}
        <div className="overflow-hidden mb-6">
          <img src={kitchenImg} alt="Hassle-free move in with fully fitted Signature kitchen and premium cabinet specifications" loading="lazy" width={1920} height={1080} className="w-full h-auto object-cover" />
        </div>

        {/* Finishes & Smart Features side by side */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Premium Finishes */}
          <div className="border border-border p-8">
            <div className="flex items-center gap-3 mb-6">
              <Wrench className="w-5 h-5 text-gold" />
              <p className="text-gold tracking-[0.2em] uppercase text-xs font-body">
                Premium Finishes
              </p>
            </div>
            <div className="space-y-3">
              {finishes.map((f, i) => (
                <div key={i} className="flex justify-between items-center">
                  <p className="text-champagne/70 font-body text-sm">{f.label}</p>
                  <p className="text-champagne/90 font-body font-medium text-sm">{f.brand}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Features */}
          <div className="border border-border p-8">
            <div className="flex items-center gap-3 mb-6">
              <Cpu className="w-5 h-5 text-gold" />
              <p className="text-gold tracking-[0.2em] uppercase text-xs font-body">
                Smart Home Features
              </p>
            </div>
            <div className="space-y-3">
              {smartFeatures.map((f, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-gold text-sm mt-0.5">✦</span>
                  <p className="text-champagne/70 font-body font-light text-sm">{f}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div className="border border-border p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <Home className="w-5 h-5 text-gold" />
            <p className="text-gold tracking-[0.2em] uppercase text-xs font-body">
              Project Details
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {projectDetails.map((d, i) => (
              <div key={i} className="flex justify-between items-start border-b border-border/30 pb-3">
                <p className="text-champagne/50 font-body text-sm">{d.label}</p>
                <p className="text-champagne/90 font-body font-medium text-sm text-right max-w-[60%]">{d.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
