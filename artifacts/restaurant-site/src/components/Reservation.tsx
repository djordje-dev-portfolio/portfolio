import { useState } from "react";
import { Calendar, Clock, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Reservation() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Reservation Requested",
        description: "We will contact you shortly to confirm your table.",
        className: "bg-card border-primary/30 text-foreground",
      });
      setFormData({ date: "", time: "", guests: "" });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="reservations" className="relative z-20 -mt-24 pb-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#0c0c0c]/95 backdrop-blur-xl border border-primary/20 p-8 sm:p-12 md:p-16 shadow-[0_40px_80px_rgba(0,0,0,0.8)]">
          
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">Reserve Your Evening</h2>
            <p className="font-sans text-muted-foreground text-sm uppercase tracking-widest">An unforgettable journey awaits</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              
              {/* Date Field */}
              <div className="relative group">
                <label className="absolute -top-5 left-0 text-[10px] font-sans uppercase tracking-widest text-primary/70">Date</label>
                <div className="flex items-center border-b border-border/60 pb-3 group-hover:border-primary/60 transition-colors focus-within:border-primary">
                  <Calendar className="w-5 h-5 text-muted-foreground mr-4 group-hover:text-primary transition-colors" />
                  <input 
                    type="date" 
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-transparent outline-none text-foreground font-sans placeholder-muted-foreground/50 [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Time Field */}
              <div className="relative group">
                <label className="absolute -top-5 left-0 text-[10px] font-sans uppercase tracking-widest text-primary/70">Time</label>
                <div className="flex items-center border-b border-border/60 pb-3 group-hover:border-primary/60 transition-colors focus-within:border-primary">
                  <Clock className="w-5 h-5 text-muted-foreground mr-4 group-hover:text-primary transition-colors" />
                  <select 
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full bg-transparent outline-none text-foreground font-sans appearance-none [&>option]:bg-card"
                  >
                    <option value="" disabled hidden>Select Time</option>
                    <option value="18:00">18:00</option>
                    <option value="19:00">19:00</option>
                    <option value="20:00">20:00</option>
                    <option value="21:00">21:00</option>
                    <option value="22:00">22:00</option>
                  </select>
                </div>
              </div>

              {/* Guests Field */}
              <div className="relative group">
                <label className="absolute -top-5 left-0 text-[10px] font-sans uppercase tracking-widest text-primary/70">Guests</label>
                <div className="flex items-center border-b border-border/60 pb-3 group-hover:border-primary/60 transition-colors focus-within:border-primary">
                  <Users className="w-5 h-5 text-muted-foreground mr-4 group-hover:text-primary transition-colors" />
                  <select 
                    name="guests"
                    required
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full bg-transparent outline-none text-foreground font-sans appearance-none [&>option]:bg-card"
                  >
                    <option value="" disabled hidden>Number of Guests</option>
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                    <option value="5">5 People</option>
                    <option value="6+">6+ People</option>
                  </select>
                </div>
              </div>

            </div>

            <div className="flex justify-center mt-6">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-12 py-4 bg-primary text-primary-foreground font-sans uppercase tracking-[0.2em] text-xs font-semibold hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Processing..." : "Request Reservation"}
              </button>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
}
