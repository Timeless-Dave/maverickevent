import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Sparkles, Target, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Marvel Girls" },
      { name: "description", content: "Learn about Marvel Girls — creating extraordinary events for bold women." },
      { property: "og:title", content: "About Us — Marvel Girls" },
      { property: "og:description", content: "Learn about Marvel Girls — creating extraordinary events for bold women." },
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
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-3">About Marvel Girls</h1>
            <p className="text-white/80 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              We're on a mission to create spaces where women feel empowered, celebrated, and connected through extraordinary experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Sparkles, title: "Bold & Beautiful", desc: "We celebrate femininity in all its forms — bold, creative, and unapologetically confident." },
            { icon: Heart, title: "Community First", desc: "Every event is designed to foster genuine connections and lasting friendships." },
            { icon: Target, title: "Excellence Always", desc: "From planning to execution, we deliver nothing short of extraordinary experiences." },
            { icon: Users, title: "Empowerment", desc: "We create platforms for women to network, grow, and inspire one another." },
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
              Marvel Girls was born from a simple idea: what if events could be more than just gatherings? What if they could be transformative experiences that celebrate the power, beauty, and brilliance of women?
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Since our first event in 2022, we've grown into one of the most recognized event brands for women. From intimate brunches to grand festivals, every Marvel Girls experience is crafted with intention, love, and attention to detail.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we've hosted over 50 events, bringing together more than 10,000 amazing women from all walks of life. And this is just the beginning.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
