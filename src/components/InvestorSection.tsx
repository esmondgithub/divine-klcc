import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const comparisons = [
  { buyer: "Buyers look at price.", investor: "Investors look at positioning." },
  { buyer: "Buyers wait.", investor: "Investors move early." },
  { buyer: "Buyers follow trends.", investor: "Investors create them." },
];

const InvestorSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6">
      <div ref={ref} className={`max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-16">
          The Difference Between{" "}
          <span className="text-muted-foreground">Buyers</span> and{" "}
          <span className="text-gold-gradient">Investors</span>
        </h2>

        <div className="space-y-4">
          {comparisons.map((c, i) => (
            <div key={i} className="grid grid-cols-2 gap-4">
              <div className="p-6 border border-border text-muted-foreground font-body font-light text-sm md:text-base">
                {c.buyer}
              </div>
              <div className="p-6 border border-gold/30 text-gold font-body font-medium text-sm md:text-base">
                {c.investor}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center font-heading italic text-lg text-gold/80 mt-12">
          "DIVINE KLCC is where informed decisions are made."
        </p>
      </div>
    </section>
  );
};

export default InvestorSection;
