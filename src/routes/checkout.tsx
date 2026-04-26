import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, Check, Ticket, MessageCircle, Loader2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { getEventByIdFromStore } from "@/lib/events-store";

const WHATSAPP_PHONE = "2348064544333";

export const Route = createFileRoute("/checkout")({
  validateSearch: (search: Record<string, unknown>) => ({
    eventId: (search.eventId as string) || "",
  }),
  head: () => ({
    meta: [
      { title: "Book Tickets — Maverick Event" },
      { name: "description", content: "Request your tickets for Maverick Event events via WhatsApp." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { eventId } = Route.useSearch();
  const event = eventId ? getEventByIdFromStore(eventId) : undefined;
  const [step, setStep] = useState<'form' | 'confirmation'>('form');
  const [ticketId, setTicketId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", tier: "regular", quantity: 1 });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!event) return;
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }
    setSubmitting(true);
    const id = `MV-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    setTicketId(id);

    const tierPrice = form.tier === "free" ? 0 : form.tier === "vip" ? event.prices.vip : event.prices.regular;
    const total = tierPrice * form.quantity;
    const lines = [
      "🎉 New Ticket Request",
      "",
      `👤 Name: ${form.name}`,
      `📞 Phone: ${form.phone}`,
      `📧 Email: ${form.email}`,
      `🎟 Event: ${event.title}`,
      `🎫 Tier: ${form.tier.charAt(0).toUpperCase() + form.tier.slice(1)}`,
      `🔢 Tickets: ${form.quantity}`,
      `💰 Total: ${total === 0 ? "Free" : `₦${total.toLocaleString()}`}`,
      `🆔 Ref: ${id}`,
    ];
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
    toast.success("Redirecting you to WhatsApp to complete your booking...");
    await new Promise((r) => setTimeout(r, 700));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitting(false);
    setStep('confirmation');
  };

  if (!event) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold text-foreground">No event selected</h1>
          <p className="mt-2 text-muted-foreground">Please select an event first.</p>
          <Button className="mt-6" asChild><Link to="/events">Browse Events</Link></Button>
        </div>
      </div>
    );
  }

  const price = form.tier === "free" ? 0 : form.tier === "vip" ? event.prices.vip : event.prices.regular;

  if (step === 'confirmation') {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 md:py-24">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-border bg-card p-8 text-center shadow-xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full gradient-primary">
            <Check className="h-8 w-8 text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">Request Sent on WhatsApp!</h1>
          <p className="mt-2 text-muted-foreground">We've opened WhatsApp with your booking details. We'll confirm shortly.</p>

          <div className="mt-8 rounded-xl bg-secondary/50 p-6 text-left space-y-3">
            <div className="flex flex-col items-center gap-3">
              <QRCodeSVG
                value={`MAVERICK-GRILLS|${ticketId}|${event.id}|${form.name}`}
                size={140}
                bgColor="transparent"
                fgColor="currentColor"
                className="text-foreground"
              />
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Ticket ID</p>
                <p className="font-mono text-lg font-bold text-primary">{ticketId}</p>
              </div>
            </div>
            <div className="border-t border-border pt-3 space-y-2 text-sm">
              <p><span className="text-muted-foreground">Event:</span> <span className="font-medium text-foreground">{event.title}</span></p>
              <p><span className="text-muted-foreground">Name:</span> <span className="font-medium text-foreground">{form.name}</span></p>
              <p><span className="text-muted-foreground">Tier:</span> <span className="font-medium text-foreground capitalize">{form.tier}</span></p>
              <p><span className="text-muted-foreground">Qty:</span> <span className="font-medium text-foreground">{form.quantity}</span></p>
              <p><span className="text-muted-foreground">Total:</span> <span className="font-bold text-primary">₦{(price * form.quantity).toLocaleString()}</span></p>
            </div>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">If WhatsApp didn't open, please check your browser pop-up settings.</p>

          <div className="mt-6 flex gap-3">
            <Button variant="outline" className="flex-1" asChild>
              <Link to="/events">More Events</Link>
            </Button>
            <Button variant="hero" className="flex-1" asChild>
              <Link to="/">Go Home</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 md:py-20">
      <Link to="/events/$eventId" params={{ eventId }} className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary text-sm mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to event
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-start gap-4 mb-8 rounded-xl bg-card border border-border p-4">
          <img src={event.image} alt={event.title} className="h-20 w-20 rounded-lg object-cover" />
          <div>
            <h2 className="font-display text-lg font-bold text-foreground">{event.title}</h2>
            <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} · {event.time}</p>
            <p className="text-sm text-muted-foreground">{event.location}</p>
          </div>
        </div>

        <h1 className="font-display text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
          <Ticket className="h-7 w-7 text-primary" /> Book Tickets
        </h1>
        <p className="text-muted-foreground mb-8">Fill in your details and we'll confirm your booking on WhatsApp.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your full name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" required value={form.phone} onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+234..." />
          </div>

          <div className="space-y-2">
            <Label>Ticket Tier</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {event.prices.free !== undefined && (
                <button type="button" onClick={() => setForm(f => ({ ...f, tier: "free" }))} className={`rounded-lg border p-3 text-sm font-medium transition-all ${form.tier === "free" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
                  Free — ₦0
                </button>
              )}
              <button type="button" onClick={() => setForm(f => ({ ...f, tier: "regular" }))} className={`rounded-lg border p-3 text-sm font-medium transition-all ${form.tier === "regular" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
                Regular — ₦{event.prices.regular.toLocaleString()}
              </button>
              <button type="button" onClick={() => setForm(f => ({ ...f, tier: "vip" }))} className={`rounded-lg border p-3 text-sm font-medium transition-all ${form.tier === "vip" ? "border-gold bg-gold/5 text-gold" : "border-border text-muted-foreground hover:border-gold/30"}`}>
                VIP — ₦{event.prices.vip.toLocaleString()}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="qty">Quantity</Label>
            <Input id="qty" type="number" min={1} max={10} required value={form.quantity} onChange={(e) => setForm(f => ({ ...f, quantity: parseInt(e.target.value) || 1 }))} />
          </div>

          <div className="rounded-xl bg-secondary/50 p-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal ({form.quantity}x {form.tier})</span>
              <span className="font-bold text-foreground">₦{(price * form.quantity).toLocaleString()}</span>
            </div>
          </div>

          <Button variant="hero" size="xl" type="submit" className="w-full rounded-xl bg-[#25D366] hover:bg-[#1FB855] text-white font-semibold gap-2" disabled={submitting}>
            {submitting ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Redirecting you to WhatsApp...</>
            ) : (
              <><MessageCircle className="h-5 w-5" /> Send Booking via WhatsApp</>
            )}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
