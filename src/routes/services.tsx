import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  UtensilsCrossed, Sparkles, Armchair, Mic2, Shield, MapPin, BedDouble,
  Camera, Music2, Users, Building2, ArrowRight, Calendar, Palette, Truck,
  Briefcase, ClipboardCheck, CheckCircle2, Award, Heart, Network, Zap,
  MessageSquare, Lightbulb, ListChecks, PlayCircle, BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventBookingForm } from "@/components/EventBookingForm";
import { HostBookingSection } from "@/components/HostBookingSection";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Plan Your Event — Maverick Event" },
      { name: "description", content: "Full-service event planning: catering, decoration, venue, security, accommodation, MC, and more. Book your event in minutes." },
      { property: "og:title", content: "Plan Your Event — Maverick Event" },
      { property: "og:description", content: "One-stop event planning and management. Plan, book and manage your event from start to finish." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Calendar, title: "Event Planning & Concept Development", desc: "End-to-end event strategy, theme creation and timeline planning tailored to your vision." },
  { icon: Palette, title: "Event Design & Styling", desc: "Stunning themes, florals, lighting and stage design that bring your concept to life." },
  { icon: MapPin, title: "Venue Sourcing & Management", desc: "We find, secure and manage the perfect venue for your size, style and budget." },
  { icon: Briefcase, title: "Vendor Coordination", desc: "Trusted, vetted vendors managed seamlessly so every detail comes together." },
  { icon: Music2, title: "Entertainment & Production", desc: "DJs, live bands, stage production and AV — engineered for unforgettable moments." },
  { icon: Truck, title: "Logistics & Operations Management", desc: "Transport, setup, scheduling and on-site logistics handled with precision." },
  { icon: Building2, title: "Corporate & Social Events", desc: "From boardroom launches to lavish weddings — bespoke planning for every occasion." },
  { icon: ClipboardCheck, title: "On-the-Day Coordination", desc: "Our team runs the show so you can be fully present and enjoy your event." },
  { icon: Camera, title: "Photography & Videography", desc: "Professional photography and videography to capture every special moment with clarity and creativity." },
  { icon: Mic2, title: "Event Hosting", desc: "Professional event hosting and MC services for weddings, corporate events, and special occasions." },
  { icon: UtensilsCrossed, title: "Catering", desc: "Premium menus crafted by top chefs — from canapés to full-course dinners." },
  { icon: Shield, title: "Security", desc: "Trained, vetted security teams to keep your event safe and orderly." },
  { icon: BedDouble, title: "Accommodation", desc: "Curated guest apartments and hotels for out-of-town attendees." },
];

const whyChoose = [
  { icon: CheckCircle2, title: "End-to-End Service", desc: "Everything for your event under one roof — no juggling vendors." },
  { icon: Award, title: "Creative Excellence", desc: "Original concepts and bold design that wow every guest." },
  { icon: Users, title: "Professional Team", desc: "Experienced planners, designers and coordinators at your service." },
  { icon: Network, title: "Reliable Network", desc: "A trusted ecosystem of vetted vendors and venue partners." },
  { icon: Heart, title: "Client-Centered Approach", desc: "Your vision drives every decision we make." },
  { icon: Zap, title: "Flawless Execution", desc: "Precision planning and on-the-day coordination that never misses." },
];

const approach = [
  { icon: MessageSquare, title: "Consultation", desc: "We listen, understand your goals and define success." },
  { icon: Lightbulb, title: "Concept Creation", desc: "We craft a creative direction unique to your event." },
  { icon: ListChecks, title: "Planning & Coordination", desc: "Detailed planning, vendor coordination and timelines." },
  { icon: PlayCircle, title: "Execution", desc: "Seamless on-the-day delivery managed by our team." },
  { icon: BarChart3, title: "Evaluation", desc: "Post-event review to measure impact and capture learnings." },
];

const vendors = [
  { icon: UtensilsCrossed, label: "Caterers" },
  { icon: Sparkles, label: "Decorators" },
  { icon: Music2, label: "DJs" },
  { icon: Mic2, label: "MCs" },
  { icon: Camera, label: "Photographers" },
  { icon: Shield, label: "Security" },
];

function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative gradient-primary overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm mb-6">
              <Sparkles className="h-4 w-4" /> One-Stop Event Planning
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-[1.1] uppercase">
              We Plan and Manage Your Event<br />from Start to Finish
            </h1>
            <p className="text-white/85 mt-5 max-w-2xl mx-auto text-lg leading-relaxed">
              Catering, decoration, venue, security, MC, accommodation — everything you need under one roof.
            </p>
            <div className="mt-8">
              <Button variant="gold" size="xl" asChild>
                <a href="#book">Plan Your Event <ArrowRight className="h-5 w-5" /></a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">What We Offer</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">Complete Event Services</h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Pick what you need — or let us handle the entire event end-to-end.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group rounded-2xl border border-border/60 bg-card p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl gradient-primary group-hover:scale-110 transition-transform">
                <s.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="hero" size="xl" asChild>
            <a href="#book">Plan Your Event <ArrowRight className="h-5 w-5" /></a>
          </Button>
        </div>
      </section>

      {/* Why Choose Maverick Event */}
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Why Us</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">Why Choose Maverick Event</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Six reasons clients trust us with their most important moments.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border/60 bg-card p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
                  <w.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">{w.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="text-center mb-14">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Process</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">Our Approach</h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">A proven five-step process from first conversation to final evaluation.</p>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-border" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {approach.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className="mx-auto mb-4 relative z-10 flex h-14 w-14 items-center justify-center rounded-full gradient-primary text-white font-display font-bold text-lg shadow-lg">
                  {i + 1}
                </div>
                <step.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <h3 className="font-display text-base font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Venue Section */}
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20 grid gap-10 lg:grid-cols-2 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Venue Sourcing</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">The Perfect Space, Sourced for You</h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              From intimate halls to grand ballrooms, beach venues to garden retreats — we leverage our network to find spaces that match your vision, capacity and budget. We handle inspections, negotiations and bookings so you don't have to.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Building2 className="h-4 w-4 text-primary" /> Halls, gardens, beaches, rooftops</li>
              <li className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> Capacity from 20 to 5,000+ guests</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Across Lagos, Abuja and beyond</li>
            </ul>
          </motion.div>
          <motion.img
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=900&q=80"
            alt="Elegant event venue"
            loading="lazy"
            className="rounded-2xl shadow-xl object-cover w-full h-72 md:h-96"
          />
        </div>
      </section>

      {/* Accommodation */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20 grid gap-10 lg:grid-cols-2 items-center">
        <motion.img
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80"
          alt="Hotel accommodation"
          loading="lazy"
          className="rounded-2xl shadow-xl object-cover w-full h-72 md:h-96 order-2 lg:order-1"
        />
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-1 lg:order-2">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Accommodation</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">Comfortable Stays for Your Guests</h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Out-of-town guests? We arrange curated guest apartments and hotel partnerships at preferential rates — so your attendees travel comfortably and arrive ready to celebrate.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><BedDouble className="h-4 w-4 text-primary" /> Luxury hotels and serviced apartments</li>
            <li className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> Group bookings with discounted rates</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Close to your event venue</li>
          </ul>
        </motion.div>
      </section>

      {/* Vendor Network */}
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <div className="text-center mb-10">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Vendor Network</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">Trusted Vendors, On Demand</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Tap into our curated network of pre-vetted event professionals.</p>
          </div>
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {vendors.map((v, i) => (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl bg-card border border-border/60 p-5 text-center hover:border-primary/40 hover:shadow-md transition-all"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl gradient-primary">
                  <v.icon className="h-5 w-5 text-white" />
                </div>
                <p className="font-display text-sm font-semibold text-foreground">{v.label}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button variant="outline" size="lg" asChild>
              <a href="#book">Request a Vendor <ArrowRight className="h-4 w-4" /></a>
            </Button>
          </div>
        </div>
      </section>

      {/* Host Booking */}
      <HostBookingSection />

      {/* Big CTA */}
      <section className="relative gradient-primary overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 py-20 md:px-8 md:py-28 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight uppercase">
              Let's Create Something Extraordinary
            </h2>
            <p className="text-white/85 mt-5 max-w-xl mx-auto text-lg leading-relaxed">
              Partner with Maverick Event to bring your vision to life.
            </p>
            <div className="mt-8">
              <Button variant="gold" size="xl" asChild>
                <a href="#book">Plan Your Event <ArrowRight className="h-5 w-5" /></a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="book" className="mx-auto max-w-4xl px-4 py-16 md:px-8 md:py-24 scroll-mt-24">
        <div className="text-center mb-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Book Now</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">Plan Your Event</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            Fill in the details below and we'll continue the conversation on WhatsApp.
          </p>
        </div>
        <EventBookingForm />
      </section>
    </div>
  );
}
