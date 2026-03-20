import { useState } from "react";

const dishes = [
  {
    id: 1,
    name: "Black Truffle Risotto",
    price: "$48",
    img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=900&q=85&auto=format&fit=crop",
    span: "large",
  },
  {
    id: 2,
    name: "Wagyu A5 Tataki",
    price: "$95",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=85&auto=format&fit=crop",
    span: "small",
  },
  {
    id: 3,
    name: "Lobster Thermidor",
    price: "$125",
    img: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=85&auto=format&fit=crop",
    span: "small",
  },
  {
    id: 4,
    name: "Foie Gras Torchon",
    price: "$58",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=85&auto=format&fit=crop",
    span: "small",
  },
  {
    id: 5,
    name: "Saffron Bouillabaisse",
    price: "$72",
    img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=85&auto=format&fit=crop",
    span: "small",
  },
  {
    id: 6,
    name: "Dark Chocolate Soufflé",
    price: "$24",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&q=85&auto=format&fit=crop",
    span: "wide",
  },
];

function DishCard({ dish, className }: { dish: typeof dishes[0]; className?: string }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className={`group relative overflow-hidden bg-[#111] cursor-pointer ${className ?? ""}`}>
      {/* Image */}
      <img
        src={dish.img}
        alt={dish.name}
        onLoad={() => setImgLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        style={{ opacity: imgLoaded ? 1 : 0, transition: "opacity 0.8s ease, filter 0.8s ease, transform 0.7s ease", filter: imgLoaded ? "blur(0)" : "blur(8px)" }}
      />

      {/* Dark gradient at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

      {/* Text */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
        <h3 className="font-serif text-lg md:text-2xl text-white font-light tracking-wide leading-tight">
          {dish.name}
        </h3>
        <p
          className="font-sans text-sm tracking-[0.2em] mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ color: "#c5a059" }}
        >
          {dish.price}
        </p>
      </div>
    </div>
  );
}

export function BentoGrid() {
  return (
    <section id="menu" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
      {/* Heading */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Signature Dishes</h2>
        <div className="w-16 h-[1px] bg-primary" />
      </div>

      {/* Bento Grid — desktop: explicit rows */}
      <div
        className="hidden md:grid gap-4"
        style={{
          gridTemplateColumns: "repeat(4, 1fr)",
          gridTemplateRows: "380px 380px 300px",
        }}
      >
        {/* Large: col 1-2, row 1-2 */}
        <DishCard dish={dishes[0]} className="col-span-2 row-span-2" />
        {/* Small: col 3, row 1 */}
        <DishCard dish={dishes[1]} className="col-span-1 row-span-1" />
        {/* Small: col 4, row 1 */}
        <DishCard dish={dishes[2]} className="col-span-1 row-span-1" />
        {/* Small: col 3, row 2 */}
        <DishCard dish={dishes[3]} className="col-span-1 row-span-1" />
        {/* Small: col 4, row 2 */}
        <DishCard dish={dishes[4]} className="col-span-1 row-span-1" />
        {/* Wide: col 1-4, row 3 */}
        <DishCard dish={dishes[5]} className="col-span-4 row-span-1" />
      </div>

      {/* Mobile: stacked single column */}
      <div className="flex flex-col gap-4 md:hidden">
        {dishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} className="h-64" />
        ))}
      </div>
    </section>
  );
}
