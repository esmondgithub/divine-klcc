import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { MapPin, Train, Building2, Footprints, ShoppingBag, HeartPulse, GraduationCap, Hotel, TreePalm, Car } from "lucide-react";
import mapImg from "@/assets/map-location.jpg";
import skylineImg from "@/assets/divine-skyline2.jpg";

const connectivity = [
  { icon: MapPin, text: "400m from Petronas Twin Towers" },
  { icon: Footprints, text: "Proposed covered walkway to KLCC" },
  { icon: Train, text: "Walking distance to KLCC LRT (400m) & MRT (550m)" },
  { icon: Car, text: "AKLEH · DUKE · SMART · MEX · Federal Highway" },
];

const categories = [
  {
    icon: ShoppingBag,
    label: "Shopping & Entertainment",
    items: [
      { name: "Suria KLCC", dist: "400m" },
      { name: "Avenue K", dist: "550m" },
      { name: "Intermark Mall", dist: "1.5km" },
      { name: "Pavilion KL", dist: "1.8km" },
      { name: "The Starhill", dist: "1.8km" },
      { name: "The Exchange TRX", dist: "2.7km" },
    ],
  },
  {
    icon: Hotel,
    label: "Hotels",
    items: [
      { name: "W Kuala Lumpur", dist: "300m" },
      { name: "Four Seasons Hotel", dist: "800m" },
      { name: "Grand Hyatt KL", dist: "1.0km" },
      { name: "Mandarin Oriental", dist: "1.0km" },
      { name: "The Ritz-Carlton", dist: "2.2km" },
      { name: "Banyan Tree KL", dist: "1.9km" },
    ],
  },
  {
    icon: Building2,
    label: "Corporate & Embassies",
    items: [
      { name: "AmBank Tower", dist: "50m" },
      { name: "Menara Public Bank", dist: "200m" },
      { name: "Australian High Commission", dist: "210m" },
      { name: "Embassy of China", dist: "1.2km" },
      { name: "Embassy of Japan", dist: "2.2km" },
      { name: "Embassy of US", dist: "2.3km" },
    ],
  },
  {
    icon: HeartPulse,
    label: "Healthcare",
    items: [
      { name: "Prince Court Medical Centre", dist: "2.1km" },
      { name: "National Heart Institute (IJN)", dist: "2.3km" },
      { name: "Gleneagles Hospital KL", dist: "3.6km" },
    ],
  },
  {
    icon: GraduationCap,
    label: "Education",
    items: [
      { name: "St. John's Institution", dist: "1.8km" },
      { name: "Raffles College", dist: "2.5km" },
      { name: "Children's House Montessori", dist: "2.8km" },
      { name: "ISKL", dist: "4.0km" },
    ],
  },
  {
    icon: TreePalm,
    label: "Recreation & Nature",
    items: [
      { name: "Saloma Link Bridge", dist: "300m" },
      { name: "KLCC Park", dist: "600m" },
      { name: "KL Forest Eco Park", dist: "1.6km" },
      { name: "Royal Selangor Golf Club", dist: "2.8km" },
    ],
  },
];

const LocationSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="location" className="scroll-mt-24 bg-secondary/30 px-6 py-24 md:scroll-mt-28 md:py-32">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body text-center mb-4">
          Strategic Position
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-6">
          400 Metres from{" "}
          <span className="text-gold-gradient">Everything That Matters</span>
        </h2>
        <p className="text-champagne/70 text-lg font-body font-light text-center max-w-3xl mx-auto mb-12 leading-relaxed">
          Set in the heart of Kuala Lumpur — surrounded by business hubs, luxury retail, world-class hotels, lush parks, and iconic landmarks.
        </p>

        {/* Skyline Panorama */}
        <div className="overflow-hidden mb-8">
          <img src={skylineImg} alt="DIVINE KLCC skyline view showing position relative to Petronas Twin Towers, Exchange 106 TRX, Merdeka 118, KL Tower, and Pavilion KL" loading="lazy" width={1920} height={1080} className="w-full h-72 md:h-[28rem] object-cover hover:scale-105 transition-transform duration-700" />
          <p className="text-champagne/50 font-body text-xs mt-2 text-center italic">DIVINE KLCC amongst KL's iconic skyline</p>
        </div>

        {/* Map Image */}
        <div className="overflow-hidden mb-12">
          <img src={mapImg} alt="DIVINE KLCC location map showing proximity to Petronas Twin Towers and surrounding landmarks" loading="lazy" width={1920} height={1080} className="w-full h-auto object-cover" />
        </div>

        {/* Connectivity Grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {connectivity.map((f, i) => (
            <div
              key={i}
              className="border border-border p-5 flex items-center gap-4 hover:border-gold/40 transition-colors"
            >
              <f.icon className="w-5 h-5 text-gold shrink-0" />
              <p className="text-champagne/80 font-body font-light text-sm">{f.text}</p>
            </div>
          ))}
        </div>

        {/* Detailed Amenity Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((cat, i) => (
            <div key={i} className="border border-border p-6 hover:border-gold/20 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <cat.icon className="w-4 h-4 text-gold" />
                <p className="text-gold text-xs font-body font-medium uppercase tracking-wider">
                  {cat.label}
                </p>
              </div>
              <div className="space-y-2">
                {cat.items.map((item, j) => (
                  <div key={j} className="flex justify-between items-center">
                    <p className="text-champagne/70 font-body font-light text-xs">{item.name}</p>
                    <p className="text-gold/70 font-body text-xs font-medium">{item.dist}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Commercial Heart */}
        <div className="border border-border p-8 text-center mb-8">
          <p className="text-gold tracking-[0.2em] uppercase text-xs font-body mb-4">
            Anchored in the Capital's Commercial Heart
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: "Petronas Twin Towers", dist: "400m" },
              { name: "The Intermark", dist: "1.5km" },
              { name: "TRX", dist: "2.7km" },
              { name: "BBCC", dist: "2.9km" },
              { name: "Merdeka 118", dist: "4.1km" },
            ].map((l, i) => (
              <div key={i}>
                <p className="text-gold font-heading font-bold text-lg">{l.dist}</p>
                <p className="text-champagne/60 font-body text-xs">{l.name}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center font-heading italic text-lg md:text-xl text-gold/80">
          "In KLCC, proximity is not convenience — it is value."
        </p>
      </div>
    </section>
  );
};

export default LocationSection;
