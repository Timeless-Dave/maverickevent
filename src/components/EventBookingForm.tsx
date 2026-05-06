import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { sendFormEmails, whatsappFallbackUrl } from "@/lib/email";

const SERVICES = [
  "Catering",
  "Decoration",
  "Rentals (Chairs, Tents, etc.)",
  "MC / Host",
  "Security",
  "Venue",
  "Accommodation",
] as const;

const EVENT_TYPES = ["Wedding", "Birthday", "Corporate", "Anniversary", "Conference", "Concert", "Other"] as const;
const BUDGETS = ["Under ₦500K", "₦500K – ₦1M", "₦1M – ₦3M", "₦3M – ₦5M", "₦5M – ₦10M", "₦10M+"] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(20),
  email: z.string().trim().email("Enter a valid email").max(255),
  eventType: z.string().min(1, "Select event type"),
  eventDate: z.string().min(1, "Select event date"),
  guests: z.string().trim().min(1, "Number of guests is required").max(10),
  location: z.string().trim().min(2, "Enter event location").max(200),
  budget: z.string().min(1, "Select a budget range"),
  services: z.array(z.string()).min(1, "Pick at least one service"),
  notes: z.string().max(1000).optional(),
});

export function EventBookingForm() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [services, setServices] = useState<string[]>([]);
  const [eventType, setEventType] = useState("");
  const [budget, setBudget] = useState("");

  const toggleService = (s: string) => {
    setServices((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      eventType,
      eventDate: String(fd.get("eventDate") ?? ""),
      guests: String(fd.get("guests") ?? ""),
      location: String(fd.get("location") ?? ""),
      budget,
      services,
      notes: String(fd.get("notes") ?? ""),
    };

    const result = schema.safeParse(payload);
    if (!result.success) {
      const first = result.error.issues[0]?.message ?? "Please complete the form";
      toast.error(first);
      return;
    }

    setSubmitting(true);
    const d = result.data;
    const lines = [
      "🎉 Event Request",
      "",
      `👤 Name: ${d.name}`,
      `📞 Phone: ${d.phone}`,
      `✉️ Email: ${d.email}`,
      `🎊 Event Type: ${d.eventType}`,
      `📅 Date: ${d.eventDate}`,
      `📍 Location: ${d.location}`,
      `👥 Guests: ${d.guests}`,
      `💰 Budget: ${d.budget}`,
      "",
      "🛠 Services Needed:",
      ...d.services.map((s) => `  • ${s}`),
    ];
    if (d.notes && d.notes.trim()) {
      lines.push("", `📝 Notes: ${d.notes.trim()}`);
    }
    const message = lines.join("\n");

    (async () => {
      try {
        await sendFormEmails({
          form_type: "Plan Event Form",
          from_name: d.name,
          from_email: d.email,
          phone: d.phone,
          event_type: d.eventType,
          message,
        });
        toast.success("Request sent! Check your email for confirmation.");
        setDone(true);
      } catch (err) {
        console.error(err);
        toast.error("Email failed. Opening WhatsApp instead...");
        window.open(whatsappFallbackUrl(message), "_blank", "noopener,noreferrer");
        setDone(true);
      } finally {
        setSubmitting(false);
      }
    })();
  };

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-border bg-card p-10 text-center"
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full gradient-primary">
          <CheckCircle2 className="h-8 w-8 text-white" />
        </div>
        <h3 className="font-display text-2xl font-bold text-foreground">Request Sent!</h3>
        <p className="mt-2 text-muted-foreground">
          We've opened WhatsApp with your event details. If it didn't open, please check your browser pop-up settings.
        </p>
        <Button
          className="mt-6"
          onClick={() => {
            setDone(false);
            setServices([]);
            setEventType("");
            setBudget("");
          }}
        >
          Plan Another Event
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" name="name" required placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" name="phone" type="tel" required placeholder="08012345678" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email *</Label>
        <Input id="email" name="email" type="email" required placeholder="you@example.com" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="eventType">Event Type *</Label>
          <Select value={eventType} onValueChange={setEventType}>
            <SelectTrigger id="eventType"><SelectValue placeholder="Select event type" /></SelectTrigger>
            <SelectContent>
              {EVENT_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="eventDate">Event Date *</Label>
          <Input id="eventDate" name="eventDate" type="date" required />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="guests">Number of Guests *</Label>
          <Input id="guests" name="guests" type="number" min={1} required placeholder="200" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Event Location *</Label>
          <Input id="location" name="location" required placeholder="Lagos, Nigeria" />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Budget Range *</Label>
        <Select value={budget} onValueChange={setBudget}>
          <SelectTrigger><SelectValue placeholder="Select budget range" /></SelectTrigger>
          <SelectContent>
            {BUDGETS.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label>Services Needed *</Label>
        <div className="grid gap-2 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <label
              key={s}
              className="flex items-center gap-3 rounded-lg border border-border bg-background p-3 text-sm cursor-pointer hover:border-primary/40 transition-colors"
            >
              <Checkbox
                checked={services.includes(s)}
                onCheckedChange={() => toggleService(s)}
              />
              <span className="text-foreground">{s}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea id="notes" name="notes" rows={4} placeholder="Tell us anything else about your event..." />
      </div>

      <Button variant="hero" size="lg" type="submit" className="w-full" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Redirecting to WhatsApp...
          </>
        ) : (
          <>
            Send via WhatsApp <Send className="h-4 w-4" />
          </>
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Your details will open in WhatsApp so we can follow up directly.
      </p>
    </form>
  );
}
