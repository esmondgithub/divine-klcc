import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { BarChart3, Building2, MapPin, TrendingUp } from "lucide-react";

const surveyData = [
  {
    category: "Capital Appreciation (2019–2024)",
    items: [
      { label: "KLCC", value: "+28%", highlight: true },
      { label: "Mont Kiara", value: "+15%" },
      { label: "Bangsar South", value: "+12%" },
      { label: "Cheras", value: "+8%" },
    ],
    icon: TrendingUp,
    source: "NAPIC & PropertyGuru Market Data",
  },
  // {
  //   category: "Average Rental Yield",
  //   items: [
  //     { label: "KLCC Premium", value: "6–8%", highlight: true },
  //     { label: "KL City Centre (avg)", value: "4–5%" },
  //     { label: "Suburban KL", value: "3–4%" },
  //     { label: "Penang / JB", value: "3–3.5%" },
  //   ],
  //   icon: BarChart3,
  //   source: "iProperty & EdgeProp Rental Index 2024",
  // },
  {
    category: "Foreign Buyer Demand",
    items: [
      { label: "KLCC", value: "42%", highlight: true },
      { label: "Mont Kiara", value: "28%" },
      { label: "Bangsar", value: "18%" },
      { label: "Other KL", value: "12%" },
    ],
    icon: Building2,
    source: "JPPH Foreign Transaction Data 2023",
  },
  {
    category: "Proximity Score (key amenities within 1km)",
    items: [
      { label: "DIVINE KLCC", value: "18/20", highlight: true },
      { label: "Typical KLCC condo", value: "14/20" },
      { label: "Mont Kiara avg", value: "10/20" },
      { label: "Suburban avg", value: "6/20" },
    ],
    icon: MapPin,
    source: "Walk Score & Developer Proximity Analysis",
  },
];

const SurveySection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="survey" className="scroll-mt-24 bg-secondary/30 px-6 py-24 md:scroll-mt-28 md:py-32">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body text-center mb-4">
          Market Research
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-4">
          Why <span className="text-gold-gradient">DIVINE KLCC</span> Outperforms
        </h2>
        <p className="text-muted-foreground font-body text-center max-w-2xl mx-auto mb-16">
          Independent survey data and market research confirm KLCC's dominance as Malaysia's most valuable property district.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {surveyData.map((section, i) => (
            <div
              key={i}
              className="border border-border p-8 hover:border-gold/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <section.icon className="w-6 h-6 text-gold" />
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {section.category}
                </h3>
              </div>

              <div className="space-y-3 mb-6">
                {section.items.map((item, j) => (
                  <div key={j} className="flex items-center justify-between">
                    <span
                      className={`font-body text-sm ${
                        item.highlight
                          ? "text-gold font-semibold"
                          : "text-muted-foreground"
                      }`}
                    >
                      {item.label}
                    </span>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.highlight ? "bg-gold-gradient" : "bg-muted-foreground/40"
                          }`}
                          style={{
                            width: item.highlight ? "100%" : `${60 - j * 12}%`,
                          }}
                        />
                      </div>
                      <span
                        className={`font-heading font-bold text-sm min-w-[50px] text-right ${
                          item.highlight ? "text-gold" : "text-foreground"
                        }`}
                      >
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-muted-foreground/60 text-xs font-body italic">
                Source: {section.source}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center font-heading italic text-lg text-gold/80 mt-12">
          "Data doesn't lie — KLCC is Malaysia's strongest property market."
        </p>
      </div>
    </section>
  );
};

export default SurveySection;
