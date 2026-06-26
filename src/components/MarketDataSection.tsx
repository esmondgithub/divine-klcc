import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Globe, Users, Plane, TrendingUp } from "lucide-react";

const insights = [
  {
    icon: TrendingUp,
    title: "Competitive Pricing Advantage",
    content: "Malaysian real estate prices remain significantly lower than Hong Kong, Singapore, Tokyo, and Taipei — offering exceptional value for international investors.",
    source: "Henry Butcher Malaysia, 2025",
  },
  {
    icon: Globe,
    title: "Rising Occupancy in KLCC",
    content: "Despite increased luxury supply in KL's Golden Triangle, occupancy rates rose year-on-year from 67% to 71% as of Q3 2024.",
    source: "CBRE | WTW, 2025",
  },
  {
    icon: Users,
    title: "250,000+ Expatriates in KL",
    content: "Kuala Lumpur is consistently ranked among the top global cities for expats — driven by affordability, quality healthcare, and a cosmopolitan lifestyle.",
    source: "ExpatGo Malaysia · InterNations Expat Insider",
  },
  {
    icon: Plane,
    title: "Top 10 Most Visited City",
    content: "Kuala Lumpur recorded the highest growth in international arrivals among the top 10 cities worldwide — a 73% jump from 2023 to 2024.",
    source: "Euromonitor International, 2024",
  },
];

const additionalStats = [
  { value: "7th", label: "Global Retirement Index 2025", source: "International Living" },
  { value: "73%", label: "Jump in International Arrivals", source: "The Star, 2024" },
  // { value: "68%", label: "Malaysians Prefer Short-Stay Rentals", source: "The Edge, 2022" },
  { value: "61M+", label: "Domestic Visitors to KL & Selangor", source: "Selangor Journal, 2025" },
];

const MarketDataSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body text-center mb-4">
          Market Intelligence
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-6">
          Malaysia's 2025{" "}
          <span className="text-gold-gradient">Real Estate Outlook</span>
        </h2>
        <p className="text-champagne/70 text-lg font-body font-light text-center max-w-3xl mx-auto mb-16 leading-relaxed">
          Malaysia offers exceptional value in property investment, with prices remaining attractively accessible compared to other prime Asian markets.
        </p>

        {/* Key Insights */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {insights.map((item, i) => (
            <div
              key={i}
              className="border border-border p-8 hover:border-gold/30 transition-colors group"
            >
              <item.icon className="w-6 h-6 text-gold mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-lg font-semibold mb-3">{item.title}</h3>
              <p className="text-champagne/70 font-body font-light text-sm leading-relaxed mb-3">
                {item.content}
              </p>
              <p className="text-champagne/40 font-body text-xs italic">{item.source}</p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {additionalStats.map((s, i) => (
            <div key={i} className="border border-border p-6 text-center hover:border-gold/30 transition-colors">
              <p className="text-3xl font-heading font-bold text-gold-gradient mb-1">{s.value}</p>
              <p className="text-champagne/70 font-body text-xs leading-relaxed mb-1">{s.label}</p>
              <p className="text-champagne/40 font-body text-[10px] italic">{s.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketDataSection;
