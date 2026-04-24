import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame, Award, Target, Users } from "lucide-react";
import logo from "@/assets/maverick-logo.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Maverick Experiences" },
      { name: "description", content: "Learn about Maverick Experiences — premium grill events and unforgettable food experiences." },
      { property: "og:title", content: "About Us — Maverick Experiences" },
      { property: "og:description", content: "Learn about Maverick Experiences — premium grill events and unforgettable food experiences." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-white/70 text-sm font-semibold uppercase tracking-wider">Our Story</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-3 uppercase">About Maverick Experiences</h1>
            <p className="text-white/80 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              We're on a mission to bring people together through the art of grilling — bold flavors, great company, and unforgettable experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Flame, title: "Bold Flavors", desc: "We celebrate the art of fire and smoke — crafting bold, unforgettable flavors at every event." },
            { icon: Users, title: "Community First", desc: "Every event is designed to bring people together over great food and genuine connections." },
            { icon: Target, title: "Excellence Always", desc: "From sourcing premium ingredients to execution, we deliver nothing short of extraordinary." },
            { icon: Award, title: "Premium Quality", desc: "We set the standard for grill events with world-class chefs, venues, and experiences." },
          ].map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-xl border border-border/50 bg-card hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary">
                <v.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Our Journey</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Maverick Grills was born from a simple idea: what if food events could be more than just meals? What if they could be transformative experiences that celebrate the craft of grilling and the joy of eating together?
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Since our first cookout in 2022, we've grown into one of the most recognized grill event brands. From intimate steak dinners to massive BBQ festivals, every Maverick Grills experience is crafted with passion, precision, and the finest ingredients.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we've hosted over 50 events, bringing together more than 10,000 food lovers from all walks of life. And this is just the beginning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Logo */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-20 flex justify-center">
          <motion.img
            src={logo}
            alt="Maverick Experiences logo"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-[180px] md:w-[260px] h-auto object-contain rounded-2xl shadow-lg"
          />
        </div>
      </section>
    </div>
  );
}
