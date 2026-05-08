import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useState } from "react";

const CTASection = () => {
  const { ref, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="register" className="scroll-mt-24 bg-secondary/30 px-6 py-24 md:scroll-mt-28 md:py-32">
      <div ref={ref} className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
          Secure Your Unit Before <span className="text-gold-gradient">Market Adjustment</span>
        </h2>
        <p className="text-muted-foreground font-body mb-12">
          Priority access is limited to selected buyers.
        </p>

        {submitted ? (
          <div className="border border-gold/40 p-12">
            <p className="font-heading text-2xl text-gold mb-2">Thank You</p>
            <p className="text-champagne/70 font-body font-light">Our team will contact you within 24 hours with exclusive details.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <input
              type="text"
              placeholder="Full Name"
              required
              maxLength={100}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-input border border-border p-4 font-body text-foreground placeholder:text-muted-foreground focus:border-gold/50 focus:outline-none transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              required
              maxLength={20}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-input border border-border p-4 font-body text-foreground placeholder:text-muted-foreground focus:border-gold/50 focus:outline-none transition-colors"
            />
            <input
              type="email"
              placeholder="Email Address"
              required
              maxLength={255}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-input border border-border p-4 font-body text-foreground placeholder:text-muted-foreground focus:border-gold/50 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="w-full bg-gold-gradient text-background font-body font-semibold tracking-widest uppercase py-4 hover:opacity-90 transition-opacity"
            >
              Register Now
            </button>
            <a
              href="https://wa.me/60139699853?text=Hi%2C%20I%27m%20interested%20to%20know%20more%20about%20Divine%20KLCC.%20Can%20you%20share%20me%20the%20brochure%20and%20price%20list%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center border border-gold/40 py-4 text-gold font-body font-medium tracking-widest uppercase hover:bg-gold/10 transition-colors"
            >
              WhatsApp Us
            </a>
          </form>
        )}
      </div>
    </section>
  );
};

export default CTASection;
