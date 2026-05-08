import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Award, Paintbrush, TreePine } from "lucide-react";
import designersLoungeImg from "@/assets/designers-lounge.jpg";

const collaborators = [
  {
    icon: Award,
    firm: "Konzepte Asia",
    title: "Architecture",
    quote: "We envision DIVINE KLCC as a radiant landmark that mirrors the city's allure at dusk — bathed in the golden glow of the setting sun.",
    description: "Forward-thinkers blending global innovation and local insight. With experts across three countries, Konzepte brings extensive technical knowledge and intercultural intelligence.",
    accomplishments: ["Pavilion Damansara Heights", "Arrow on Swanston, Melbourne", "TheCommune, Phnom Penh"],
  },
  {
    icon: Paintbrush,
    firm: "Ministry of Design",
    title: "Interior Design",
    quote: "Inspired by the sublime enigma of a fading sunset and its captivating cinematic colours — a holistic lifestyle experience filled with sensorial drama.",
    description: "A design powerhouse with 156 global accolades. MOD crafts immersive spaces that blend art, emotion, and urban sophistication — from a mysterious tunnel-like entrance to panoramic sky bars.",
    accomplishments: ["HouHai Hotel, Penang", "Macalister Mansion, Singapore", "Citi Wealth Hub, Beijing"],
  },
  {
    icon: TreePine,
    firm: "Seksan Design (SD2)",
    title: "Landscape Architecture",
    quote: "The four layers of landscape spaces were intentionally planned to maximize outdoor lifestyle — like a forest canopy guiding our design concept.",
    description: "Committed to integrating natural elements into urban environments. SD2 creates award-winning spaces that blend functionality and aesthetic appeal — a forest in the sky.",
    accomplishments: ["PJ Trade Centre — MLAA Excellence Award", "Tamarind Square — MLAA Honours Award", "Wetlands Arboretum — MLAA Project of the Year 2025"],
  },
];

const DesignersSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="designers" className="scroll-mt-24 px-6 py-24 md:scroll-mt-28 md:py-32">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body text-center mb-4">
          Crafted by the Best
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-6">
          A Collaboration of{" "}
          <span className="text-gold-gradient">Award-Winning Visionaries</span>
        </h2>
        <p className="text-champagne/70 text-lg font-body font-light text-center max-w-3xl mx-auto mb-16 leading-relaxed">
          DIVINE KLCC is a masterful collaboration between award-winning architecture, interiors, and landscape visionaries. Furnished and finished by Signature, the entire development showcases a seamless integration of quality, craftsmanship, and enduring style.
        </p>

        {/* Designer Lounge Hero Image */}
        <div className="overflow-hidden mb-12">
          <img src={designersLoungeImg} alt="Crafted by Award-Winning Designers — luxurious lounge interior by Ministry of Design" loading="lazy" width={1920} height={1080} className="w-full h-72 md:h-[28rem] object-cover hover:scale-105 transition-transform duration-700" />
          <p className="text-champagne/50 font-body text-xs mt-2 text-center italic">Artist's Impression</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {collaborators.map((c, i) => (
            <div
              key={i}
              className="border border-border p-8 hover:border-gold/30 transition-colors group flex flex-col"
            >
              <c.icon className="w-7 h-7 text-gold mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-gold text-xs font-body uppercase tracking-widest mb-1">{c.firm}</p>
              <h3 className="font-heading text-lg font-semibold mb-4">{c.title}</h3>
              
              <blockquote className="text-champagne/50 font-body italic text-sm border-l-2 border-gold/30 pl-4 mb-4 leading-relaxed">
                "{c.quote}"
              </blockquote>
              
              <p className="text-champagne/70 font-body font-light text-sm leading-relaxed mb-5 flex-1">
                {c.description}
              </p>
              
              <div>
                <p className="text-gold text-[10px] font-body uppercase tracking-widest mb-2">Notable Projects</p>
                {c.accomplishments.map((a, j) => (
                  <p key={j} className="text-champagne/50 font-body text-xs leading-relaxed">
                    ✦ {a}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignersSection;
