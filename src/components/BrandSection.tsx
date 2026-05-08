import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import skylineImg from "@/assets/divine-skyline.jpg";

const BrandSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6">
      <div ref={ref} className={`max-w-5xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="h-px w-24 line-gold mx-auto mb-12" />

        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-8 leading-tight">
          Own a Piece of Kuala Lumpur's{" "}
          <span className="text-gold-gradient">Most Powerful Address</span>
        </h2>

        <p className="text-champagne/70 text-lg md:text-xl font-body font-light leading-relaxed mb-12">
          DIVINE KLCC places you within the city's most valuable square kilometre — where global business, luxury lifestyle, and high-net-worth demand intersect.
        </p>

        {/* Skyline Comparison */}
        <div className="overflow-hidden">
          <img
            src={skylineImg}
            alt="DIVINE KLCC skyline comparison — A New Icon Rises at 320m"
            loading="lazy"
            width={1920}
            height={800}
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="h-px w-24 line-gold mx-auto mt-12" />
      </div>
    </section>
  );
};

export default BrandSection;
