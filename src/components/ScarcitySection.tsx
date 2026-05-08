import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const ScarcitySection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6 bg-secondary/30">
      <div ref={ref} className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-8">
          Scarcity Creates Value.{" "}
          <span className="text-gold-gradient">KLCC Has Both.</span>
        </h2>

        <p className="text-champagne/70 text-lg md:text-xl font-body font-light leading-relaxed max-w-2xl mx-auto">
          With limited land and increasing demand, properties within KLCC are not just assets — they are long-term wealth positions.
        </p>
      </div>
    </section>
  );
};

export default ScarcitySection;
