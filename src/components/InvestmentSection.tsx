import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { TrendingUp, Wallet, Users, Landmark } from "lucide-react";

const data = [
  {
    icon: TrendingUp,
    title: "Capital Growth",
    description: "KLCC properties have shown consistent appreciation due to limited supply and sustained global demand.",
  },
  // {
  //   icon: Wallet,
  //   title: "Rental Yield",
  //   stats: "5%–7%",
  //   sub: "long-term rental · up to 10%+ short-term",
  // },
  {
    icon: Users,
    title: "Tenant Demand",
    description: "Driven by expatriates, corporate executives, and international visitors.",
  },
  {
    icon: Landmark,
    title: "Future Growth",
    description: "Financial district expansion (TRX), infrastructure upgrades, continued foreign interest.",
  },
];

const InvestmentSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="investment" className="scroll-mt-24 px-6 py-24 md:scroll-mt-28 md:py-32">
      <div ref={ref} className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body text-center mb-4">Investment Analysis</p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-16">
          The Numbers Behind <span className="text-gold-gradient">the Opportunity</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {data.map((item, i) => (
            <div
              key={i}
              className="border border-border p-8 md:p-10 hover:border-gold/30 transition-colors group"
            >
              <item.icon className="w-7 h-7 text-gold mb-5 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{item.title}</h3>
              {item.stats && (
                <p className="text-4xl font-heading font-bold text-gold-gradient mb-2">{item.stats}</p>
              )}
              {item.sub && (
                <p className="text-muted-foreground text-sm font-body">{item.sub}</p>
              )}
              {item.description && (
                <p className="text-champagne/70 font-body font-light leading-relaxed">{item.description}</p>
              )}
            </div>
          ))}
        </div>

        <p className="text-center font-heading italic text-lg text-gold/80 mt-12">
          "While others sell promises, KLCC delivers performance."
        </p>
      </div>
    </section>
  );
};

export default InvestmentSection;
