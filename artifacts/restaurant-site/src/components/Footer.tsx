import { MapPin, Phone, UtensilsCrossed } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-t border-border/30">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Logo Mark */}
        <button 
          onClick={scrollToTop}
          className="mb-12 group flex flex-col items-center hover:opacity-80 transition-opacity"
        >
          <UtensilsCrossed className="w-8 h-8 text-primary mb-6 group-hover:rotate-12 transition-transform duration-500" />
          <span className="font-serif text-3xl md:text-4xl text-foreground tracking-[0.3em] font-light ml-[0.3em]">
            GASTRONOMY
          </span>
        </button>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full text-center max-w-4xl mb-20">
          
          <div className="flex flex-col items-center">
            <span className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Location</span>
            <div className="flex items-center text-foreground/80 font-serif text-lg">
              <MapPin className="w-4 h-4 text-primary mr-2" />
              14 Rue de la Paix, Monaco
            </div>
          </div>

          <div className="flex flex-col items-center border-y md:border-y-0 md:border-x border-primary/20 py-8 md:py-0">
            <span className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Working Hours</span>
            <div className="text-primary font-serif text-xl tracking-wide">
              Daily <span className="mx-2 opacity-50">&mdash;</span> 12:00 to 23:00
            </div>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Reservations</span>
            <a href="tel:+37793256500" className="flex items-center text-foreground/80 font-serif text-lg hover:text-primary transition-colors">
              <Phone className="w-4 h-4 text-primary mr-2" />
              +377 93 25 65 00
            </a>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="w-full h-[1px] bg-primary/20 mb-8" />
        
        <div className="w-full flex flex-col sm:flex-row justify-between items-center text-[11px] font-sans tracking-widest text-muted-foreground/60 uppercase">
          <span>&copy; {new Date().getFullYear()} Gastronomy Reimagined. All rights reserved.</span>
          <span className="mt-4 sm:mt-0 text-primary/80">Crafted by Djordje Design</span>
        </div>

      </div>
    </footer>
  );
}
