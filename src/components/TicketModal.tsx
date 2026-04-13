import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, Ticket, CheckCircle, Mail, Minus, Plus } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import type { EventData } from "@/lib/events-data";

interface TicketModalProps {
  event: EventData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Step = "form" | "confirmation";

function generateTicketId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "MG-";
  for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

export function TicketModal({ event, open, onOpenChange }: TicketModalProps) {
  const [step, setStep] = useState<Step>("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedTier, setSelectedTier] = useState<"free" | "regular" | "vip">(
    event.prices.free !== undefined ? "free" : "regular"
  );
  const [ticketId, setTicketId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const tierPrice = selectedTier === "free" ? 0 : selectedTier === "vip" ? event.prices.vip : event.prices.regular;
  const total = tierPrice * quantity;

  function resetForm() {
    setStep("form");
    setName("");
    setEmail("");
    setPhone("");
    setQuantity(1);
    setSelectedTier(event.prices.free !== undefined ? "free" : "regular");
    setTicketId("");
  }

  function handleOpenChange(val: boolean) {
    if (!val) resetForm();
    onOpenChange(val);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    setIsSubmitting(true);
    // Simulate processing
    await new Promise((r) => setTimeout(r, 1200));
    const id = generateTicketId();
    setTicketId(id);
    setStep("confirmation");
    setIsSubmitting(false);
    toast.success("Ticket booked successfully!");
  }

  const tiers = [
    ...(event.prices.free !== undefined
      ? [{ key: "free" as const, label: "Free", price: 0, desc: "Basic access" }]
      : []),
    { key: "regular" as const, label: "Regular", price: event.prices.regular, desc: "Standard access" },
    { key: "vip" as const, label: "VIP", price: event.prices.vip, desc: "Premium experience" },
  ];

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        {step === "form" && (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-xl flex items-center gap-2">
                <Ticket className="h-5 w-5 text-primary" /> Get Tickets
              </DialogTitle>
              <DialogDescription>Book your spot for this event</DialogDescription>
            </DialogHeader>

            {/* Event summary */}
            <div className="rounded-lg border border-border bg-secondary/30 p-4 space-y-2">
              <h3 className="font-display font-bold text-foreground">{event.title}</h3>
              <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-primary" />{new Date(event.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-primary" />{event.time}</span>
                <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-primary" />{event.location}</span>
              </div>
            </div>

            {/* Tier selection */}
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Select Ticket Tier</Label>
              <div className="grid gap-2">
                {tiers.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setSelectedTier(t.key)}
                    className={`flex items-center justify-between rounded-lg border p-3 text-left transition-all ${
                      selectedTier === t.key
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                        {t.label}
                        {t.key === "vip" && <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-primary/50 text-primary">★</Badge>}
                      </p>
                      <p className="text-xs text-muted-foreground">{t.desc}</p>
                    </div>
                    <span className="font-bold text-primary text-sm">
                      {t.price === 0 ? "Free" : `₦${t.price.toLocaleString()}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ticket-name">Full Name</Label>
                <Input id="ticket-name" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ticket-email">Email Address</Label>
                <Input id="ticket-email" type="email" placeholder="john@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ticket-phone">Phone Number</Label>
                <Input id="ticket-phone" type="tel" placeholder="+234 800 000 0000" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <Label>Quantity</Label>
                <div className="flex items-center gap-3">
                  <Button type="button" variant="outline" size="icon" className="h-8 w-8" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-bold text-foreground">{quantity}</span>
                  <Button type="button" variant="outline" size="icon" className="h-8 w-8" onClick={() => setQuantity(Math.min(10, quantity + 1))}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between rounded-lg bg-primary/10 p-3">
                <span className="text-sm font-medium text-foreground">Total</span>
                <span className="text-lg font-bold text-primary">
                  {total === 0 ? "Free" : `₦${total.toLocaleString()}`}
                </span>
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Processing..." : total === 0 ? "Register Now" : `Pay ₦${total.toLocaleString()}`}
              </Button>
            </form>
          </>
        )}

        {step === "confirmation" && (
          <div className="flex flex-col items-center text-center py-4 space-y-5">
            <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-3">
              <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground">Booking Confirmed!</h2>
              <p className="text-sm text-muted-foreground mt-1">
                You have successfully registered for this event
              </p>
            </div>

            {/* QR Code */}
            <div className="rounded-xl border border-border bg-white p-4">
              <QRCodeSVG
                value={JSON.stringify({ ticketId, event: event.title, name, email, quantity, tier: selectedTier })}
                size={180}
                level="M"
              />
            </div>

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Ticket ID</p>
              <p className="font-mono text-lg font-bold text-primary tracking-wider">{ticketId}</p>
            </div>

            <div className="rounded-lg bg-secondary/50 p-4 w-full text-left space-y-2">
              <p className="text-sm font-semibold text-foreground">{event.title}</p>
              <p className="text-xs text-muted-foreground">{name} · {quantity} × {selectedTier.charAt(0).toUpperCase() + selectedTier.slice(1)}</p>
              <p className="text-xs text-muted-foreground">{new Date(event.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {event.time}</p>
            </div>

            {/* Email notification simulation */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-primary/5 rounded-lg px-4 py-2.5 w-full">
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <span>A confirmation email has been sent to <strong className="text-foreground">{email}</strong></span>
            </div>

            <Button variant="outline" className="w-full" onClick={() => handleOpenChange(false)}>
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
