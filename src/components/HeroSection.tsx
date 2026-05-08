import heroImg from "@/assets/hero-klcc.jpg";
import heroVideo from "@/assets/VID-20260416-WA0007.mov";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="KLCC Skyline at night with Petronas Twin Towers"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <br /><br /><br /><br />
        <p className="text-gold tracking-[0.4em] uppercase text-sm font-body font-medium mb-6 animate-fade-in opacity-0">
          Kuala Lumpur City Centre
        </p>

        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up opacity-0" style={{ animationDelay: "0.2s" }}>
          An Icon Above <br className="hidden md:block" />
          <span className="text-gold-gradient">the Rest</span>
        </h1>

        <p className="font-heading italic text-2xl md:text-3xl text-gold mb-4 animate-fade-up opacity-0" style={{ animationDelay: "0.4s" }}>
          DIVINE KLCC
        </p>

        <p className="text-champagne/80 text-base md:text-lg max-w-2xl mx-auto mb-10 font-body font-light animate-fade-up opacity-0" style={{ animationDelay: "0.6s" }}>
          A luxury serviced residence just 400 metres from the Petronas Twin Towers — panoramic skyline views, world-class facilities, and unmatched investment potential.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 animate-fade-up opacity-0" style={{ animationDelay: "0.8s" }}>
          <a
            href="#register"
            className="bg-gold-gradient px-8 py-4 text-sm font-body font-semibold tracking-widest uppercase text-background hover:opacity-90 transition-opacity"
          >
            Get Private Access
          </a>
          <a
            href="https://wa.me/60139699853?text=Hi%2C%20I%27m%20interested%20to%20know%20more%20about%20Divine%20KLCC.%20Can%20you%20share%20me%20the%20brochure%20and%20price%20list%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gold/40 px-8 py-4 text-sm font-body font-medium tracking-widest uppercase text-gold hover:bg-gold/10 transition-colors"
          >
            Download E-Book
          </a>
        </div>

        <p className="text-muted-foreground text-xs tracking-widest uppercase animate-fade-in opacity-0" style={{ animationDelay: "1.2s" }}>
          Limited release &nbsp;·&nbsp; High-demand location
        </p>

        <div className="mt-8 w-full max-w-3xl mx-auto animate-fade-up opacity-0" style={{ animationDelay: "1.4s" }}>
          <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="w-full rounded-sm object-cover"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in opacity-0" style={{ animationDelay: "1.5s" }}>
        <div className="w-px h-16 bg-gradient-to-b from-gold/60 to-transparent mx-auto" />
      </div>
    </section>
  );
};

export default HeroSection;
