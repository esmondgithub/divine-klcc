import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Hotel, Star, Bot, Smartphone, Coffee, ShieldCheck, Plane, BadgePercent } from "lucide-react";

const stats = [
  { value: "RM500M+", label: "Assets Under Management" },
  { value: "600,000+", label: "Total Bookings" },
  { value: "200,000+", label: "Guest Reviews" },
  { value: "2,100+", label: "Rooms Managed" },
];

const services = [
  { icon: Plane, text: "Airport Transfer" },
  { icon: Smartphone, text: "Self Check-In Kiosk" },
  { icon: Coffee, text: "24/7 Gourmet Room Service" },
  { icon: Bot, text: "Robot Delivery Services" },
  { icon: Hotel, text: "Front Desk & Bell Services" },
  { icon: ShieldCheck, text: "Integrated Smart Home Features" },
  { icon: Star, text: "Hotel-Grade Aesop Toiletries" },
  { icon: BadgePercent, text: "4% Performance Assurance Baseline*" },
];

const ownerPrivileges = [
  "Additional carpark allocation",
  "7 nights free stay at any MHG property",
  "20% discount on all MHG bookings",
  "Public liability insurance coverage",
  "Smart revenue management to maximize returns",
  "JMC representation on behalf of owners",
];

const MapleReserveSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="maple-reserve" className="scroll-mt-24 bg-secondary/30 px-6 py-24 md:scroll-mt-28 md:py-32">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body text-center mb-4">
          Managed by Maple Reserve
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-6">
          Designer Living at{" "}
          <span className="text-gold-gradient">The Heart of The City</span>
        </h2>
        <p className="text-champagne/70 text-lg font-body font-light text-center max-w-3xl mx-auto mb-16 leading-relaxed">
          Malaysia's largest short-stay management company chain. Every stay is beautifully designed and deeply personal — where culture, creativity, and community intersect.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((s, i) => (
            <div key={i} className="border border-border p-6 text-center hover:border-gold/30 transition-colors">
              <p className="text-2xl md:text-3xl font-heading font-bold text-gold-gradient mb-1">
                {s.value}
              </p>
              <p className="text-champagne/60 font-body text-xs uppercase tracking-wider">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Services */}
        <div className="border border-border p-8 md:p-10 mb-8">
          <p className="text-gold tracking-[0.2em] uppercase text-xs font-body mb-6">
            Mark of Distinction
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s, i) => (
              <div key={i} className="flex items-center gap-3 p-3">
                <s.icon className="w-5 h-5 text-gold shrink-0" />
                <p className="text-champagne/80 font-body font-light text-sm">{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Owner Privileges */}
        <div className="border border-border p-8 md:p-10">
          <p className="text-gold tracking-[0.2em] uppercase text-xs font-body mb-6">
            Exclusive Owner Privileges
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ownerPrivileges.map((p, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-gold text-sm mt-0.5">✦</span>
                <p className="text-champagne/70 font-body font-light text-sm leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
          <p className="text-champagne/40 font-body text-xs mt-6 italic">
            *Early bird offer — limited units available. Subject to terms & conditions.
          </p>
        </div>

        {/* Platform Partners */}
        <div className="mt-8 border border-border p-6 text-center">
          <p className="text-champagne/50 font-body text-xs uppercase tracking-wider mb-3">
            Listed on Major Platforms
          </p>
          <p className="text-champagne/70 font-body font-light text-sm">
            Booking.com · Airbnb · Agoda · Expedia · Hotels.com · Traveloka · TripAdvisor · Ctrip
          </p>
        </div>
      </div>
    </section>
  );
};

export default MapleReserveSection;
