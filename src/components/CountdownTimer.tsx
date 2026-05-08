import { useState, useEffect } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const CountdownTimer = () => {
  const { ref, isVisible } = useScrollReveal();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date("2026-04-11T00:00:00+08:00");

    const update = () => {
      const now = new Date().getTime();
      const diff = target.getTime() - now;
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="py-16 px-6">
      <div ref={ref} className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <p className="text-gold tracking-[0.3em] uppercase text-xs font-body mb-2">Official Launch</p>
        <p className="font-heading text-xl md:text-2xl font-semibold text-foreground mb-6">11 April 2026</p>
        <div className="flex justify-center gap-4 md:gap-8">
          {units.map((u) => (
            <div key={u.label} className="border border-border p-4 md:p-6 min-w-[70px] md:min-w-[90px]">
              <p className="font-heading text-3xl md:text-4xl font-bold text-gold">
                {String(u.value).padStart(2, "0")}
              </p>
              <p className="text-muted-foreground text-xs font-body uppercase tracking-wider mt-1">{u.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountdownTimer;
