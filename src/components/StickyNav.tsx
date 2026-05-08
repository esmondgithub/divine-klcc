import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const navLinks = [
  { id: "developer", label: "Developer" },
  { id: "designers", label: "Designers" },
  { id: "location", label: "Location" },
  { id: "facilities", label: "Facilities" },
  { id: "product", label: "Product" },
  { id: "maple-reserve", label: "Maple Reserve" },
  { id: "investment", label: "Investment" },
  { id: "survey", label: "Why KLCC" },
];

const StickyNav = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDesktopOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavigate = (id: string) => {
    setDesktopOpen(false);
    setMobileOpen(false);

    const target = document.getElementById(id);
    if (!target) return;

    window.history.replaceState(null, "", `#${id}`);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => handleNavigate("hero")}
          className="font-heading text-lg font-bold tracking-wider text-gold"
        >
          DIVINE KLCC
        </button>

        <div className="hidden items-center gap-6 md:flex">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDesktopOpen((open) => !open)}
              aria-expanded={desktopOpen}
              className="flex items-center gap-1 text-xs font-body uppercase tracking-widest text-muted-foreground transition-colors hover:text-gold"
            >
              Explore
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${desktopOpen ? "rotate-180" : ""}`}
              />
            </button>

            {desktopOpen && (
              <div className="absolute right-0 top-full mt-3 w-56 rounded-lg border border-border/50 bg-background/95 py-2 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200 backdrop-blur-md">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavigate(link.id)}
                    className="block w-full px-4 py-2.5 text-left text-xs font-body uppercase tracking-widest text-muted-foreground transition-colors hover:bg-accent/50 hover:text-gold"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNavigate("register")}
            className="bg-gold-gradient px-5 py-2 text-xs font-body font-semibold uppercase tracking-widest text-background transition-opacity hover:opacity-90"
          >
            Register
          </button>
        </div>

        <button
          type="button"
          className="text-muted-foreground transition-colors hover:text-gold md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border/50 bg-background/95 animate-in slide-in-from-top-2 duration-200 backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavigate(link.id)}
                className="py-1 text-left text-sm font-body uppercase tracking-widest text-muted-foreground transition-colors hover:text-gold"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavigate("register")}
              className="mt-2 bg-gold-gradient px-5 py-2.5 text-center text-sm font-body font-semibold uppercase tracking-widest text-background transition-opacity hover:opacity-90"
            >
              Register
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default StickyNav;
