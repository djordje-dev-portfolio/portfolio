import { useRef, useEffect, useState } from "react";

export function Ambiance() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative py-32 md:py-48 bg-[#0d0d0d] bg-grain overflow-hidden border-y border-border/50"
    >
      {/* Decorative large blurry circle in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-stretch justify-center gap-12 md:gap-24">
          
          {/* Vertical Text Column */}
          <div className="hidden md:flex items-center justify-center">
            <h2 className={`text-vertical font-sans text-primary text-xs uppercase tracking-[0.4em] font-semibold opacity-80 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              The Experience
            </h2>
          </div>
          
          {/* Mobile Title */}
          <div className="md:hidden w-full text-center">
             <h2 className="font-sans text-primary text-xs uppercase tracking-[0.4em] font-semibold opacity-80">
              The Experience
            </h2>
            <div className="w-px h-8 bg-primary/40 mx-auto mt-6" />
          </div>

          {/* Emotional Description Column */}
          <div className={`max-w-2xl text-center md:text-left ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
            <p className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[42px] leading-[1.6] text-foreground/90 font-light">
              Step into a realm where gastronomy transcends sustenance. The air carries whispers of aged cognac and fresh herbs. 
              <span className="block mt-6 mb-6">
                Candlelight dances across hand-polished silverware. Each dish is a meditation—a perfect confluence of fire, soil, and artistry.
              </span>
              <span className="italic text-primary/90">
                Here, time slows. The world outside fades. What remains is pure, unhurried pleasure.
              </span>
            </p>
            
            <div className="mt-16 flex items-center justify-center md:justify-start gap-4">
              <div className="w-12 h-[1px] bg-primary/40" />
              <div className="w-2 h-2 rounded-full bg-primary/40" />
              <div className="w-12 h-[1px] bg-primary/40" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
