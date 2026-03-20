import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { Ambiance } from "@/components/Ambiance";
import { Reservation } from "@/components/Reservation";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col w-full overflow-x-hidden selection:bg-primary/30 selection:text-primary">
      <Hero />
      <BentoGrid />
      <Ambiance />
      <Reservation />
      <Footer />
    </main>
  );
}
