import { useState } from "react";

const dishes = [
  {
    id: 1,
    name: "Black Truffle Risotto",
    price: "$48",
    img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80&auto=format&fit=crop",
    className: "md:col-span-2 md:row-span-2",
    tall: true,
  },
  {
    id: 2,
    name: "Wagyu A5 Tataki",
    price: "$95",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80&auto=format&fit=crop",
    className: "md:col-span-1",
    tall: false,
  },
  {
    id: 3,
    name: "Lobster Thermidor",
    price: "$125",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600&q=80&auto=format&fit=crop",
    className: "md:col-span-1",
    tall: false,
  },
  {
    id: 4,
    name: "Foie Gras Torchon",
    price: "$58",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80&auto=format&fit=crop",
    className: "md:col-span-1",
    tall: false,
  },
  {
    id: 5,
    name: "Saffron Bouillabaisse",
    price: "$72",
    img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80&auto=format&fit=crop",
    className: "md:col-span-1",
    tall: false,
  },
  {
    id: 6,
    name: "Dark Chocolate Soufflé",
    price: "$24",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80&auto=format&fit=crop",
    className: "md:col-span-2",
    tall: false,
  },
];

function DishCard({ dish }: { dish: typeof dishes[0] }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden bg-card border border-white/5 cursor-pointer ${dish.className} ${dish.tall ? "min-h-[500px]" : "min-h-[300px]"}`}
    >
      {/* Image */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ opacity: imgLoaded ? 1 : 0, filter: imgLoaded ? "blur(0px)" : "blur(12px)" }}
      >
        <img
          src={dish.img}
          alt={dish.name}
          onLoad={() => setImgLoaded(true)}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>

      {/* Dark placeholder while loading */}
      {!imgLoaded && (
        <div className="absolute inset-0 bg-card animate-pulse" />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
        <h3 className="font-serif text-xl md:text-2xl text-white font-light tracking-wide mb-1">
          {dish.name}
        </h3>
        <p className="font-sans text-sm tracking-[0.2em] text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-400">
          {dish.price}
        </p>
      </div>
    </div>
  );
}

export function BentoGrid() {
  return (
    <section id="menu" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
          Signature Dishes
        </h2>
        <div className="w-16 h-[1px] bg-primary" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5 auto-rows-auto">
        {dishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </section>
  );
}
