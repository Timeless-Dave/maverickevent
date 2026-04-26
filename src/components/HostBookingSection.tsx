import { useState } from "react";
import { motion } from "framer-motion";
import { Mic2, Star, Clock, Sparkles, MessageCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const WHATSAPP_PHONE = "2348064544333";

interface HostPackage {
  id: string;
  duration: string;
  price: string;
  highlights: string[];
  badge?: string;
}

const packages: HostPackage[] = [
  {
    id: "2hr",
    duration: "2 Hours",
    price: "₦200,000",
    highlights: ["Intimate gatherings", "Professional MC", "Custom intro script"],
  },
  {
    id: "3hr",
    duration: "3 Hours",
    price: "₦280,000",
    highlights: ["Most popular", "Full event hosting", "Crowd engagement segments"],
    badge: "Most Booked",
  },
  {
    id: "4-8hr",
    duration: "4 – 8 Hours",
    price: "₦500,000+",
    highlights: ["Full-day events", "Weddings & galas", "Multi-segment hosting"],
  },
];

export function HostBookingSection() {
  const [selected, setSelected] = useState<string>("3hr");

  const handleBook = (pkg: HostPackage) => {
    setSelected(pkg.id);
    const message = `Hello, I would like to book your event hosting service.\n\nDuration: ${pkg.duration} — ${pkg.price}\n\nPlease provide availability and next steps.`;
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Event Hosting</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">Book an Event Host</h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Professional MCs that command the room, energize your guests and keep your event on schedule.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border bg-card overflow-hidden shadow-lg"
          >
            <div className="aspect-[4/5] relative overflow-hidden bg-secondary">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Maverick MC — professional event host"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <Badge className="bg-primary text-primary-foreground border-0 mb-2">
                  <Mic2 className="h-3 w-3 mr-1" /> Featured Host
                </Badge>
                <h3 className="font-display text-2xl font-bold">Maverick MC</h3>
                <div className="flex items-center gap-1 mt-1 text-sm">
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  <span className="ml-1 text-white/90">200+ events</span>
                </div>
              </div>
            </div>
            <div className="p-5 space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Charismatic, bilingual host with 8+ years moderating weddings, corporate galas, product launches and concerts across Nigeria. Known for sharp timing, crowd control and a polished stage presence.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="outline" className="text-xs">Weddings</Badge>
                <Badge variant="outline" className="text-xs">Corporate</Badge>
                <Badge variant="outline" className="text-xs">Concerts</Badge>
                <Badge variant="outline" className="text-xs">Bilingual</Badge>
              </div>
            </div>
          </motion.div>

          {/* Pricing tiers */}
          <div className="space-y-4">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`group rounded-2xl border bg-card p-6 transition-all hover:shadow-lg ${
                  selected === pkg.id ? "border-primary ring-1 ring-primary shadow-md" : "border-border hover:border-primary/40"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Clock className="h-4 w-4 text-primary" />
                      <h4 className="font-display text-lg font-bold text-foreground">{pkg.duration}</h4>
                      {pkg.badge && (
                        <Badge className="bg-gold text-gold-foreground border-0 text-[10px] uppercase tracking-wider">
                          <Sparkles className="h-3 w-3 mr-1" /> {pkg.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-2xl font-bold text-primary mb-3">{pkg.price}</p>
                    <ul className="space-y-1.5">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="h-3.5 w-3.5 text-primary shrink-0" /> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    variant="hero"
                    size="lg"
                    onClick={() => handleBook(pkg)}
                    className="bg-[#25D366] hover:bg-[#1FB855] text-white font-semibold gap-2 whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" /> Book This Host
                  </Button>
                </div>
              </motion.div>
            ))}
            <p className="text-xs text-muted-foreground text-center pt-2">
              Final pricing depends on travel, event type and add-ons. Confirmed on WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
