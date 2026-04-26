import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowLeft, Ticket, Users, Sparkles, Music2, UtensilsCrossed, Shirt, ShieldCheck, Plane, Hotel, Car, Lightbulb, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CountdownTimer } from "@/components/CountdownTimer";
import { TicketModal } from "@/components/TicketModal";
import { getEventByIdFromStore } from "@/lib/events-store";
import { useState } from "react";

export const Route = createFileRoute("/events/$eventId")({
  loader: ({ params }) => {
    const event = getEventByIdFromStore(params.eventId);
    if (!event) throw notFound();
    return event;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Event"} — Maverick Event` },
      { name: "description", content: loaderData?.description?.slice(0, 155) ?? "" },
      { property: "og:title", content: `${loaderData?.title ?? "Event"} — Maverick Event` },
      { property: "og:description", content: loaderData?.description?.slice(0, 155) ?? "" },
    ],
  }),
  component: EventDetailPage,
  notFoundComponent: () => (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold gradient-text">Event Not Found</h1>
        <p className="mt-2 text-muted-foreground">This event doesn't exist or has been removed.</p>
        <Button className="mt-6" asChild><Link to="/events">Browse Events</Link></Button>
      </div>
    </div>
  ),
});

function EventDetailPage() {
  const event = Route.useLoaderData();
  const [ticketOpen, setTicketOpen] = useState(false);

  // Dynamic pricing tiers — Early Bird (-20%), Regular, Late (+25%)
  const earlyBird = Math.round(event.prices.regular * 0.8);
  const regular = event.prices.regular;
  const late = Math.round(event.prices.regular * 1.25);

  const eventTime = new Date(event.date).getTime();
  const now = Date.now();
  const daysUntil = Math.ceil((eventTime - now) / (1000 * 60 * 60 * 24));
  const currentTier: "early" | "regular" | "late" =
    daysUntil > 30 ? "early" : daysUntil > 7 ? "regular" : "late";
  const nextChange = daysUntil > 30 ? daysUntil - 30 : daysUntil > 7 ? daysUntil - 7 : 0;
  return (
    <div>
      <div className="relative h-[50vh] min-h-[400px]">
        <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="mx-auto max-w-5xl">
            <Link to="/events" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Events
            </Link>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge className="bg-primary text-primary-foreground border-0">{event.category}</Badge>
              <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm capitalize">{event.status}</Badge>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white">{event.title}</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2">
            {event.status === "upcoming" && (
              <div className="mb-8">
                <p className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Event Starts In</p>
                <CountdownTimer targetDate={event.date} />
              </div>
            )}

            <div className="space-y-4 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <Calendar className="h-5 w-5 text-primary" />
                <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <Clock className="h-5 w-5 text-primary" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{event.location}</span>
              </div>
            </div>

            <h2 className="font-display text-xl font-bold text-foreground mb-4">About This Event</h2>
            <p className="text-muted-foreground leading-relaxed">{event.description}</p>

            {/* What to Expect */}
            <div className="mt-10">
              <h2 className="font-display text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" /> What to Expect
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-card p-4 text-center">
                  <Music2 className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-semibold text-foreground">Entertainment</p>
                  <p className="text-xs text-muted-foreground mt-1">Live music & DJs</p>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 text-center">
                  <UtensilsCrossed className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-semibold text-foreground">Food &amp; Drinks</p>
                  <p className="text-xs text-muted-foreground mt-1">Premium catering on site</p>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 text-center">
                  <Users className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-semibold text-foreground">Activities</p>
                  <p className="text-xs text-muted-foreground mt-1">Networking &amp; experiences</p>
                </div>
              </div>
            </div>

            {/* Important Info */}
            <div className="mt-10">
              <h2 className="font-display text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" /> Important Info
              </h2>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <Shirt className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">Dress Code</p>
                    <p className="text-muted-foreground">Smart casual. VIP guests encouraged to dress to impress.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">Entry Rules</p>
                    <p className="text-muted-foreground">Valid ID required. Doors close 30 minutes after start time. No outside food or drinks.</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="sticky top-24 rounded-xl border border-border bg-card p-6 shadow-lg">
              <h3 className="font-display text-lg font-bold text-foreground mb-1 flex items-center gap-2">
                <Ticket className="h-5 w-5 text-primary" /> Tickets
              </h3>
              <p className="text-xs text-muted-foreground mb-3">Prices increase as event date approaches</p>

              <div className="space-y-3 mb-5">
                <div className={`flex items-center justify-between rounded-lg border p-3 transition-colors ${currentTier === "early" ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border opacity-60"}`}>
                  <div>
                    <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                      Early Bird
                      <span className="text-[10px] uppercase tracking-wider bg-gold text-gold-foreground rounded px-1.5 py-0.5">Best Deal</span>
                    </p>
                    <p className="text-xs text-muted-foreground">Limited time</p>
                  </div>
                  <span className="font-bold text-primary">₦{earlyBird.toLocaleString()}</span>
                </div>
                <div className={`flex items-center justify-between rounded-lg border p-3 transition-colors ${currentTier === "regular" ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border opacity-60"}`}>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Regular</p>
                    <p className="text-xs text-muted-foreground">Standard pricing</p>
                  </div>
                  <span className="font-bold text-primary">₦{regular.toLocaleString()}</span>
                </div>
                <div className={`flex items-center justify-between rounded-lg border p-3 transition-colors ${currentTier === "late" ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border opacity-60"}`}>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Late</p>
                    <p className="text-xs text-muted-foreground">Last-minute access</p>
                  </div>
                  <span className="font-bold text-primary">₦{late.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border-2 border-gold/50 bg-gold/5 p-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground flex items-center gap-1">VIP <Users className="h-3 w-3 text-gold" /></p>
                    <p className="text-xs text-muted-foreground">Premium experience</p>
                  </div>
                  <span className="font-bold text-gold">₦{event.prices.vip.toLocaleString()}</span>
                </div>
              </div>

              {nextChange > 0 && currentTier !== "late" && event.status !== "past" && (
                <div className="flex items-center gap-2 rounded-lg bg-primary/5 border border-primary/20 p-2.5 mb-4 text-xs text-foreground">
                  <TrendingUp className="h-4 w-4 text-primary shrink-0" />
                  <span>Price increases in <strong>{nextChange} {nextChange === 1 ? "day" : "days"}</strong></span>
                </div>
              )}

              {event.status !== "past" ? (
                <Button variant="hero" size="lg" className="w-full" onClick={() => setTicketOpen(true)}>
                  Buy Tickets
                </Button>
              ) : (
                <Button variant="secondary" size="lg" className="w-full" disabled>
                  Event Ended
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Plan Your Trip */}
      <section className="bg-secondary/40 border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-12 md:px-8 md:py-16">
          <div className="text-center mb-10">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Logistics</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mt-2 text-foreground">Plan Your Trip</h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Travel and accommodation tips so you arrive ready to enjoy the event.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Car className="h-5 w-5 text-primary" />
                <h3 className="font-display text-lg font-bold text-foreground">For Lagos Attendees</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Ride-hail (Bolt, Uber, inDrive) directly to {event.location}</li>
                <li className="flex items-start gap-2"><Car className="h-4 w-4 text-primary shrink-0 mt-0.5" /> On-site parking available — arrive 30 min early</li>
                <li className="flex items-start gap-2"><MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Directions and pin shared on WhatsApp after booking</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Plane className="h-5 w-5 text-primary" />
                <h3 className="font-display text-lg font-bold text-foreground">Coming from Outside Lagos</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><Plane className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Fly into Murtala Muhammed (LOS) — check Air Peace, Ibom Air, Green Africa</li>
                <li className="flex items-start gap-2"><Hotel className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Hotels nearby: Eko Hotel, Radisson Blu, Lagos Continental</li>
                <li className="flex items-start gap-2"><MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Ask us — we can secure discounted partner rates</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2 rounded-lg bg-primary/5 border border-primary/20 p-3 text-sm text-foreground">
              <Lightbulb className="h-4 w-4 text-primary shrink-0" />
              <span>Book early to avoid high costs</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-primary/5 border border-primary/20 p-3 text-sm text-foreground">
              <Lightbulb className="h-4 w-4 text-primary shrink-0" />
              <span>Arrive a day before the event</span>
            </div>
          </div>
        </div>
      </section>

      <TicketModal event={event} open={ticketOpen} onOpenChange={setTicketOpen} />
    </div>
  );
}
