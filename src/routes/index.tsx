import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Flame, Star, Users, Calendar,
  UtensilsCrossed, Sparkles, Armchair, Mic2, Shield, MapPin, BedDouble,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/EventCard";
import { CountdownTimer } from "@/components/CountdownTimer";
import { testimonials } from "@/lib/events-data";
import { useEvents } from "@/lib/events-store";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const { events } = useEvents();
  const featured = events.filter((e) => e.featured);
  const nextEvent = featured[0];
  const [email, setEmail] = useState("");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-90" />
        <div className="absolute inset-0" style={{ backgroundImage: `url(${nextEvent?.image})`, backgroundSize: 'cover', backgroundPosition: 'center', mixBlendMode: 'overlay', opacity: 0.3 }} />
        <div className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm mb-6">
              <Sparkles className="h-4 w-4" /> Professional Event Management
            </span>
            <h1 className="font-display text-4xl font-extrabold text-white md:text-6xl lg:text-7xl leading-[1.1] mb-6 uppercase">
              Crafting Extraordinary<br /><span className="italic">Event</span> Experiences
            </h1>
            <p className="text-lg text-white/85 leading-relaxed mb-8 max-w-xl">
              Maverick Event delivers complete event planning, production, hosting, entertainment, logistics, and memorable experiences for corporate and social occasions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="gold" size="xl" asChild>
                <Link to="/services">
                  Plan Your Event <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button size="xl" className="bg-white/15 text-white border border-white/30 hover:bg-white/25 backdrop-blur-sm" asChild>
                <Link to="/events">View Events</Link>
              </Button>
            </div>
          </motion.div>

          {nextEvent && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-12"
            >
              <p className="text-white/60 text-sm mb-3 font-medium uppercase tracking-wider">Next Event Countdown</p>
              <CountdownTimer targetDate={nextEvent.date} />
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-6 px-4 py-12 md:px-8">
          {[
            { icon: Calendar, value: "50+", label: "Events Hosted" },
            { icon: Users, value: "10K+", label: "Attendees" },
            { icon: Star, value: "4.9", label: "Avg Rating" },
            { icon: Flame, value: "100%", label: "Satisfaction" },
          ].map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <s.icon className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="font-display text-3xl font-bold text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Services</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">Everything Your Event Needs</h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">From the first idea to the final guest leaving — we handle every detail.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: UtensilsCrossed, title: "Catering", desc: "Premium menus & top chefs" },
            { icon: Sparkles, title: "Decoration", desc: "Themes, florals & lighting" },
            { icon: Armchair, title: "Rentals", desc: "Chairs, tents, sound, more" },
            { icon: Mic2, title: "MC / Host", desc: "Engaging professional hosts" },
            { icon: Shield, title: "Security", desc: "Trained, vetted teams" },
            { icon: MapPin, title: "Venue Sourcing", desc: "Perfect spaces, secured" },
            { icon: BedDouble, title: "Accommodation", desc: "Hotels & guest apartments" },
            { icon: Calendar, title: "Event Hosting", desc: "Full-event MC & coordination" },
          ].map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="rounded-2xl border border-border/60 bg-card p-5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl gradient-primary">
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-display text-base font-bold text-foreground">{s.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button variant="hero" size="lg" asChild>
            <Link to="/services">Plan Your Event <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Featured Events */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 border-t border-border">

        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Don't Miss Out</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">Featured Events</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <EventCard event={event} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button variant="outline" size="lg" asChild>
            <Link to="/events">View All Events <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Reviews</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">What Our Customers Say</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl bg-card p-6 shadow-sm border border-border/50"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-sm font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.event}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{t.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="gradient-primary">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Stay in the Loop</h2>
          <p className="text-white/80 mb-8 max-w-md mx-auto">Subscribe to our newsletter and never miss an event, exclusive access, or early-bird tickets.</p>
          <form onSubmit={(e) => { e.preventDefault(); setEmail(""); }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 rounded-lg border-0 bg-white/20 px-4 py-3 text-white placeholder:text-white/60 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/40"
              required
            />
            <Button variant="gold" size="lg" type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </>
  );
}
