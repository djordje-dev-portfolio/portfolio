import { useState } from "react";

const dishes = [
  {
    id: 1,
    name: "Black Truffle Risotto",
    price: "$48",
    img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=1200&q=85&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Wagyu A5 Tataki",
    price: "$95",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=85&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Lobster Thermidor",
    price: "$125",
    img: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=1200&q=85&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Foie Gras Torchon",
    price: "$58",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=85&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Saffron Bouillabaisse",
    price: "$72",
    img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=85&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Dark Chocolate Soufflé",
    price: "$24",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1200&q=85&auto=format&fit=crop",
  },
];

function DishCard({ dish }: { dish: typeof dishes[0] }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className="group relative overflow-hidden cursor-pointer" style={{ height: "520px" }}>
      {/* Image */}
      <img
        src={dish.img}
        alt={dish.name}
        onLoad={() => setImgLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-700 ease-out"
        style={{
          opacity: imgLoaded ? 1 : 0,
          filter: imgLoaded ? "blur(0)" : "blur(10px)",
          transition: "opacity 0.9s ease, filter 0.9s ease, transform 0.7s ease",
        }}
      />

      {/* Dark placeholder */}
      {!imgLoaded && <div className="absolute inset-0 bg-[#111]" />}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      {/* Text */}
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 flex items-end justify-between">
        <div>
          <h3 className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide">
            {dish.name}
          </h3>
        </div>
        <div
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-400 text-right"
          style={{ color: "#c5a059" }}
        >
          <span className="font-sans text-xl tracking-widest">{dish.price}</span>
        </div>
      </div>
    </div>
  );
}

export function BentoGrid() {
  return (
    <section id="menu" className="py-24 md:py-32">
      {/* Heading */}
      <div className="flex flex-col items-center mb-16 text-center px-4">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Signature Dishes</h2>
        <div className="w-16 h-[1px] bg-primary" />
      </div>

      {/* Vertical list — full width, one below the other */}
      <div className="flex flex-col gap-3">
        {dishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </section>
  );
}
