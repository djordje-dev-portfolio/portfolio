import { useState, useEffect, useRef } from "react";

const dishes = [
  {
    id: 1,
    name: "Black Truffle Risotto",
    price: "$48",
    img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80",
    className: "md:col-span-2 md:row-span-2 min-h-[400px] md:min-h-[600px]",
    delay: "delay-100"
  },
  {
    id: 2,
    name: "Wagyu A5 Tataki",
    price: "$95",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
    className: "md:col-span-1 min-h-[300px]",
    delay: "delay-200"
  },
  {
    id: 3,
    name: "Lobster Thermidor",
    price: "$125",
    img: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80",
    className: "md:col-span-1 min-h-[300px]",
    delay: "delay-300"
  },
  {
    id: 4,
    name: "Foie Gras Torchon",
    price: "$58",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
    className: "md:col-span-1 min-h-[350px]",
    delay: "delay-400"
  },
  {
    id: 5,
    name: "Saffron Bouillabaisse",
    price: "$72",
    img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
    className: "md:col-span-1 min-h-[350px]",
    delay: "delay-500"
  },
  {
    id: 6,
    name: "Dark Chocolate Soufflé",
    price: "$24",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    className: "md:col-span-2 min-h-[350px]",
    delay: "delay-100"
  }
];

export function BentoGrid() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" ref={sectionRef} className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
      <div className="flex flex-col items-center mb-16 md:mb-24 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
          Signature Dishes
        </h2>
        <div className="w-16 h-[1px] bg-primary"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-auto">
        {dishes.map((dish) => (
          <div 
            key={dish.id} 
            className={`group relative overflow-hidden bg-card border border-border/40 cursor-pointer ${dish.className} ${isVisible ? 'animate-fade-in-up ' + dish.delay : 'opacity-0'}`}
          >
            {/* Image Container */}
            <div className="absolute inset-0 h-[75%] md:h-[80%] overflow-hidden">
              <div className="absolute inset-0 bg-background/20 z-10 group-hover:bg-transparent transition-colors duration-700" />
              {isVisible && (
                <img 
                  src={dish.img} 
                  alt={dish.name}
                  className="w-full h-full object-cover animate-blur-in transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
              )}
            </div>
            
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-card via-card/90 to-transparent z-20 transition-all duration-500 group-hover:h-3/4" />
            
            {/* Content Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-30 flex flex-col justify-end h-full">
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <h3 className="font-serif text-2xl md:text-3xl text-foreground font-light tracking-wide mb-2 drop-shadow-md">
                  {dish.name}
                </h3>
                <p className="font-sans text-primary text-sm tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {dish.price}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
