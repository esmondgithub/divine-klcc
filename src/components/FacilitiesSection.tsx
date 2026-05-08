import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Images
import poolImg from "@/assets/swimming-pool.jpg";
import rooftopBar360Img from "@/assets/rooftop-bar-360.jpg";
import rooftopBarImg from "@/assets/rooftop-bar.jpg";
import rooftopBarImg2 from "@/assets/rooftop-bar2.jpg";
import altitudeImg from "@/assets/altitude-lounge.jpg";
import vipLoungeImg from "@/assets/vip-lounge.jpg";
import vipPowderImg from "@/assets/vip-lounge-powder-room.jpg";
import gymImg from "@/assets/gymnasium.jpg";
import kidsImg from "@/assets/kids-play-gym.jpg";
import businessImg from "@/assets/business-lounge.jpg";
import receptionImg from "@/assets/reception-cafe.jpg";
import receptionImg2 from "@/assets/reception-cafe2.jpg";

interface FacilityCard {
  image: string;
  name: string;
  description: string;
  category: string;
}

const facilityCards: FacilityCard[] = [
  { image: poolImg, name: "Sky Infinity Pool", description: "KLCC skyline view at ~300m above the city", category: "Sky & Signature" },
  { image: rooftopBar360Img, name: "360° Rooftop Sky Bar", description: "Malaysia's first and tallest rooftop bar", category: "Sky & Signature" },
  { image: rooftopBarImg, name: "Private Sky Lounge", description: "Exclusive social deck with panoramic views", category: "Sky & Signature" },
  { image: altitudeImg, name: "Altitude Viewing Deck", description: "Panoramic cityscape from the clouds", category: "Sky & Signature" },
  { image: rooftopBarImg2, name: "Heated Sky Jacuzzi Retreat", description: "Unwind under the stars with Twin Towers views", category: "Sky & Signature" },
  { image: vipLoungeImg, name: "VIP Lounge & Wine Cellar", description: "Curated wines in an opulent setting", category: "Sky & Signature" },
  { image: vipPowderImg, name: "VIP Powder Room", description: "Gold-finished luxury powder room", category: "Wellness & Relaxation" },
  { image: receptionImg2, name: "Tranquil Tea Garden Retreat", description: "Intimate seating among curated greenery", category: "Wellness & Relaxation" },
  { image: receptionImg, name: "Sky Co-Working Lounge", description: "Work with a view — designed for productivity", category: "Modern Lifestyle" },
  { image: businessImg, name: "Private Business Lounge", description: "Executive spaces overlooking KLCC", category: "Modern Lifestyle" },
  { image: gymImg, name: "Sky Fitness Studio", description: "State-of-the-art gymnasium with city views", category: "Fitness & Active Living" },
  { image: kidsImg, name: "Interactive Kids Adventure", description: "Imaginative play gym for little ones", category: "Family & Social" },
];

const FacilitiesSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, [checkScroll]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLDivElement>("[data-card]")?.offsetWidth || 320;
    el.scrollBy({ left: dir === "left" ? -cardWidth * 2 : cardWidth * 2, behavior: "smooth" });
  };

  // Lightbox keyboard nav
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i !== null ? Math.min(i + 1, facilityCards.length - 1) : null));
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i !== null ? Math.max(i - 1, 0) : null));
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <section id="facilities" className="scroll-mt-24 bg-secondary/30 py-24 md:scroll-mt-28 md:py-32 overflow-hidden">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Header */}
        <div className="px-6 mb-12 text-center">
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-body mb-4">
            50+ Curated Lifestyle Facilities
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-5">
            A Private Sanctuary{" "}
            <span className="text-gold-gradient">in the Sky</span>
          </h2>
          <p className="text-muted-foreground text-lg font-body font-light max-w-3xl mx-auto leading-relaxed">
            50+ curated lifestyle facilities designed for modern living and ultimate relaxation
          </p>
        </div>

        {/* Scrollable Gallery */}
        <div className="relative group">
          {/* Fade edges */}
          <div className={`absolute left-0 top-0 bottom-0 w-12 md:w-20 z-10 bg-gradient-to-r from-secondary/80 to-transparent pointer-events-none transition-opacity ${canScrollLeft ? "opacity-100" : "opacity-0"}`} />
          <div className={`absolute right-0 top-0 bottom-0 w-12 md:w-20 z-10 bg-gradient-to-l from-secondary/80 to-transparent pointer-events-none transition-opacity ${canScrollRight ? "opacity-100" : "opacity-0"}`} />

          {/* Nav buttons */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background/80 backdrop-blur border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background/80 backdrop-blur border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Cards container */}
          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-5 overflow-x-auto px-6 pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
          >
            {facilityCards.map((card, i) => (
              <div
                key={i}
                data-card
                className="flex-shrink-0 w-[80vw] sm:w-[45vw] md:w-[30vw] lg:w-[23vw] snap-start cursor-pointer group/card"
                onClick={() => setLightboxIndex(i)}
              >
                <div className="relative overflow-hidden rounded-xl md:rounded-2xl shadow-lg shadow-black/20 aspect-[4/5]">
                  <img
                    src={card.image}
                    alt={card.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  {/* Text */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                    <p className="text-primary/80 text-[10px] md:text-xs tracking-[0.2em] uppercase font-body mb-1">
                      {card.category}
                    </p>
                    <h3 className="font-heading text-base md:text-lg font-semibold text-foreground leading-tight mb-1">
                      {card.name}
                    </h3>
                    <p className="text-foreground/60 text-xs font-body font-light line-clamp-1">
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 px-6">
          <button
            onClick={() => setLightboxIndex(0)}
            className="px-8 py-3 border border-primary text-primary font-body text-sm tracking-wider uppercase hover:bg-primary hover:text-primary-foreground transition-colors rounded-sm"
          >
            View Full Facilities Gallery
          </button>
          <a
            href="https://wa.me/60139699853?text=I'm%20interested%20in%20DIVINE%20KLCC%20private%20viewing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-primary text-primary-foreground font-body text-sm tracking-wider uppercase hover:bg-primary/90 transition-colors rounded-sm"
          >
            Book Your Private Viewing Today
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center hover:bg-foreground/20 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>

          {lightboxIndex > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex - 1); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-foreground/10 flex items-center justify-center hover:bg-foreground/20 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </button>
          )}

          {lightboxIndex < facilityCards.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex + 1); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-foreground/10 flex items-center justify-center hover:bg-foreground/20 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </button>
          )}

          <div className="max-w-5xl max-h-[85vh] px-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={facilityCards[lightboxIndex].image}
              alt={facilityCards[lightboxIndex].name}
              className="max-w-full max-h-[75vh] object-contain mx-auto rounded-lg"
            />
            <div className="text-center mt-4">
              <p className="text-primary/80 text-xs tracking-[0.2em] uppercase font-body mb-1">
                {facilityCards[lightboxIndex].category}
              </p>
              <h3 className="font-heading text-xl font-semibold text-foreground">
                {facilityCards[lightboxIndex].name}
              </h3>
              <p className="text-foreground/60 text-sm font-body font-light mt-1">
                {facilityCards[lightboxIndex].description}
              </p>
              <p className="text-muted-foreground text-xs mt-3">
                {lightboxIndex + 1} / {facilityCards.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FacilitiesSection;
