import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Building, Shield, Award, Factory } from "lucide-react";

const highlights = [
  { icon: Building, label: "Builder Conglomerate", desc: "End-to-end solutions from building materials to property development" },
  { icon: Shield, label: "QLASSIC Certified", desc: "IBS & BIM construction methods ensuring superior build quality" },
  { icon: Award, label: "Multiple Awards", desc: "Real Estate Excellence Honours, MDA Awards, Holiday Home Awards" },
  { icon: Factory, label: "5 Listed Companies", desc: "Backed by five public-listed companies — financially strong & trusted" },
];

const DeveloperSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="developer" className="scroll-mt-24 px-6 py-24 md:scroll-mt-28 md:py-32">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body text-center mb-4">
          The Developer
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-6">
          Built by <span className="text-gold-gradient">Chin Hin Group</span>
        </h2>
        <p className="text-champagne/70 text-lg font-body font-light text-center max-w-3xl mx-auto mb-16 leading-relaxed">
          A builder conglomerate that brings together building materials, construction, property development, and living solutions into one integrated powerhouse. New ideas for a new generation.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="border border-border p-6 text-center hover:border-gold/30 transition-colors group"
            >
              <h.icon className="w-7 h-7 text-gold mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-sm font-semibold mb-2 uppercase tracking-wider">
                {h.label}
              </h3>
              <p className="text-champagne/60 font-body font-light text-xs leading-relaxed">
                {h.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Chin Hin Commitments */}
        <div className="border border-border p-8 md:p-10">
          <p className="text-gold tracking-[0.2em] uppercase text-xs font-body mb-6">
            Our Commitments
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Future-ready concepts aligned to new generation aspirations",
              "Function and feature-rich residences that enhance value",
              "Unmatched value with uncompromising quality standards",
              "Community-centric developments facilitating connections",
              "Smart technologies that are user-friendly and unobtrusive",
              "New ideas that continuously push industry boundaries",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-gold text-sm mt-0.5">✦</span>
                <p className="text-champagne/70 font-body font-light text-sm leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperSection;
