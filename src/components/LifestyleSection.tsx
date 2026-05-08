import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import iconicImg from "@/assets/iconic-view.jpg";
import { ShoppingBag, UtensilsCrossed, Briefcase } from "lucide-react";

const perks = [
  { icon: ShoppingBag, text: "Walk to Suria KLCC & Pavilion" },
  { icon: UtensilsCrossed, text: "Fine dining & rooftop experiences" },
  { icon: Briefcase, text: "Business hubs & international networks" },
];

const LifestyleSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6">
      <div ref={ref} className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body text-center mb-4">Lifestyle</p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-16">
          A Lifestyle <span className="text-gold-gradient">Few Can Access</span>
        </h2>

        <div className="overflow-hidden mb-12">
          <img src={iconicImg} alt="DIVINE KLCC iconic night view with Petronas Twin Towers" loading="lazy" width={1920} height={1080} className="w-full h-72 md:h-[28rem] object-cover hover:scale-105 transition-transform duration-700" />
          <p className="text-champagne/50 font-body text-xs mt-2 text-center italic">Own KLCC's most iconic view.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {perks.map((p, i) => (
            <div key={i} className="flex items-center gap-4 p-6 border border-border hover:border-gold/30 transition-colors">
              <p.icon className="w-5 h-5 text-gold shrink-0" />
              <p className="text-champagne/80 font-body font-light">{p.text}</p>
            </div>
          ))}
        </div>

        <p className="text-center font-heading italic text-lg text-gold/80">
          "This is not city living. This is elite living."
        </p>
      </div>
    </section>
  );
};

export default LifestyleSection;
