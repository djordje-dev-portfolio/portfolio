import { useEffect, useState } from "react";

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      {/* landing page hero fine dining restaurant dark atmosphere */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-out"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80")',
          transform: loaded ? 'scale(1.05)' : 'scale(1)'
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-[#0a0a0a]/65 mix-blend-multiply" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <h2 className="animate-fade-in-up delay-100 font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-foreground/60 mb-6 font-medium">
          Where every bite tells a story
        </h2>
        
        <h1 className="animate-fade-in-up delay-200 text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-serif leading-[0.9] text-foreground mb-12 drop-shadow-2xl">
          Gastronomy<br />
          <span className="italic text-primary/90">Reimagined</span>
        </h1>
        
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 w-full sm:w-auto animate-fade-in-up delay-300">
          <button 
            onClick={() => scrollToSection('menu')}
            className="w-full sm:w-auto px-10 py-4 bg-primary text-primary-foreground font-sans uppercase tracking-[0.15em] text-xs font-semibold hover:bg-foreground transition-colors duration-500 shadow-[0_0_40px_rgba(197,160,89,0.15)]"
          >
            Explore Menu
          </button>
          
          <button 
            onClick={() => scrollToSection('reservations')}
            className="w-full sm:w-auto px-10 py-4 bg-transparent border border-primary/40 text-foreground font-sans uppercase tracking-[0.15em] text-xs font-semibold backdrop-blur-md hover:bg-primary/10 hover:border-primary transition-all duration-500"
          >
            Reserve Table
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center animate-fade-in-up delay-500">
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary/60 to-transparent animate-pulse-subtle" />
      </div>
    </section>
  );
}
