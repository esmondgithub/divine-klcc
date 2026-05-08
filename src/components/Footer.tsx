const Footer = () => (
  <footer className="py-12 px-6 border-t border-border">
    <div className="max-w-4xl mx-auto text-center">
      <p className="font-heading text-xl text-gold mb-2">DIVINE KLCC</p>
      <p className="text-muted-foreground text-sm font-body mb-1">
        Exclusively marketed by <span className="text-gold font-medium">June Homes Malaysia Property</span>
      </p>
      <p className="text-muted-foreground text-xs font-body">
        © {new Date().getFullYear()} June Homes Malaysia Property. All rights reserved. This is an exclusive investment opportunity.
      </p>
    </div>
  </footer>
);

export default Footer;
