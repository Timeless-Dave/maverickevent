import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame, Award, Target, Users, Eye, Compass, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import logo from "@/assets/maverick-logo.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Maverick Event — Crafting Experiences. Delivering Excellence." },
      { name: "description", content: "Maverick Event is a full-service event planning and management company creating unforgettable experiences across Nigeria." },
      { property: "og:title", content: "About Maverick Event" },
      { property: "og:description", content: "Crafting Experiences. Delivering Excellence." },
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
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-3 uppercase">About Maverick Event</h1>
            <p className="text-white/85 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              Crafting Experiences. Delivering Excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Who We Are</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">A Full-Service Event Company</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Maverick Event is a full-service event planning and management company dedicated to creating unforgettable experiences. From intimate gatherings to large-scale productions, we combine creativity, precision and passion to bring every vision to life.
            </p>
            <p>
              We blend strategy with imagination, handling every detail — concept, design, logistics, vendors and on-the-day coordination — so our clients can be fully present in their own moments.
            </p>
            <p>
              With a trusted network of vendors and an experienced in-house team, we've built our reputation on flawless execution, creative excellence and a genuinely client-centered approach.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border/60 bg-card p-8 hover:shadow-lg hover:shadow-primary/5 transition-all"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary">
              <Compass className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To deliver exceptional event experiences through creativity, precision and a deep understanding of our clients' visions — turning every occasion into a meaningful, memorable celebration.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-border/60 bg-card p-8 hover:shadow-lg hover:shadow-primary/5 transition-all"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary">
              <Eye className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-3">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To become Africa's most trusted name in event planning — setting the standard for creativity, professionalism and unforgettable experiences across every occasion we touch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Values</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">What Drives Us</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Flame, title: "Bold Creativity", desc: "We bring original ideas and fearless design to every event we craft." },
            { icon: Users, title: "Client First", desc: "Your vision drives every decision — your moment, our mission." },
            { icon: Target, title: "Excellence Always", desc: "From planning to execution, we deliver nothing short of extraordinary." },
            { icon: Award, title: "Trusted Quality", desc: "A reliable network and seasoned team you can count on, every time." },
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

      {/* CTA */}
      <section className="gradient-primary">
        <div className="mx-auto max-w-3xl px-4 py-20 md:px-8 md:py-24 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white uppercase leading-tight">
              Let's Create Something Extraordinary
            </h2>
            <p className="text-white/85 mt-4 max-w-xl mx-auto text-lg">
              Partner with Maverick Event to bring your vision to life.
            </p>
            <div className="mt-8">
              <Button variant="gold" size="xl" asChild>
                <Link to="/services">Plan Your Event <ArrowRight className="h-5 w-5" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logo */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-20 flex justify-center">
          <motion.img
            src={logo}
            alt="Maverick Event logo"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-[260px] md:w-[380px] h-auto object-contain rounded-2xl shadow-lg"
          />
        </div>
      </section>
    </div>
  );
}
