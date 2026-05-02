import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, Ticket, CheckCircle, Minus, Plus, MessageCircle, Loader2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import type { EventData } from "@/lib/events-data";
import { addPayment } from "@/lib/payments-store";

interface TicketModalProps {
  event: EventData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Step = "form" | "confirmation";

const WHATSAPP_PHONE = "2348064544333";

export function TicketModal({ event, open, onOpenChange }: TicketModalProps) {
  const [step, setStep] = useState<Step>("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedTier, setSelectedTier] = useState<"free" | "regular" | "vip">(
    event.prices.free !== undefined ? "free" : "regular"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [proofImage, setProofImage] = useState<string>("");
  const [proofError, setProofError] = useState<string | null>(null);
  const proofRef = useRef<HTMLInputElement>(null);

  const tierPrice = selectedTier === "free" ? 0 : selectedTier === "vip" ? event.prices.vip : event.prices.regular;
  const total = tierPrice * quantity;
  const requiresProof = total > 0;

  function resetForm() {
    setStep("form");
    setName("");
    setEmail("");
    setPhone("");
    setQuantity(1);
    setSelectedTier(event.prices.free !== undefined ? "free" : "regular");
    setProofImage("");
    setProofError(null);
    if (proofRef.current) proofRef.current.value = "";
  }

  function handleOpenChange(val: boolean) {
    if (!val) resetForm();
    onOpenChange(val);
  }

  function handleProofUpload(e: React.ChangeEvent<HTMLInputElement>) {
    setProofError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/jpg", "image/webp"].includes(file.type)) {
      setProofError("Please upload a JPG, PNG or WEBP image.");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setProofError("Image must be smaller than 3MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setProofImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    if (requiresProof && !proofImage) {
      toast.error("Please upload your payment proof");
      return;
    }
    setIsSubmitting(true);

    // Save submission for admin review
    addPayment({
      fullName: name,
      phone,
      email,
      eventId: event.id,
      eventName: event.title,
      ticketType: selectedTier,
      quantity,
      amount: total,
      proofImage: proofImage || "",
    });

    const lines = [
      "🎉 New Event Request",
      "",
      `👤 Name: ${name}`,
      `📞 Phone: ${phone}`,
      `📧 Email: ${email}`,
      `🎟 Event: ${event.title}`,
      `🎫 Tier: ${selectedTier.charAt(0).toUpperCase() + selectedTier.slice(1)}`,
      `🔢 Quantity: ${quantity}`,
      `💰 Total: ${total === 0 ? "Free" : `₦${total.toLocaleString()}`}`,
    ];
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;

    toast.success("Redirecting you to WhatsApp to complete your booking...");
    await new Promise((r) => setTimeout(r, 700));
    window.open(url, "_blank", "noopener,noreferrer");
    setIsSubmitting(false);
    setStep("confirmation");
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
                <Ticket className="h-5 w-5 text-primary" /> Request a Spot
              </DialogTitle>
              <DialogDescription>Send your booking details on WhatsApp</DialogDescription>
            </DialogHeader>

            <div className="rounded-lg border border-border bg-secondary/30 p-4 space-y-2">
              <h3 className="font-display font-bold text-foreground">{event.title}</h3>
              <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-primary" />{new Date(event.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-primary" />{event.time}</span>
                <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-primary" />{event.location}</span>
              </div>
            </div>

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

              {requiresProof && (
                <div className="space-y-2">
                  <Label htmlFor="proof-upload" className="flex items-center gap-1.5">
                    <Upload className="h-3.5 w-3.5 text-primary" /> Payment Proof (screenshot)
                  </Label>
                  <input
                    ref={proofRef}
                    id="proof-upload"
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    onChange={handleProofUpload}
                    className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90 cursor-pointer"
                  />
                  {proofError && <p className="text-xs text-destructive">{proofError}</p>}
                  {proofImage && (
                    <div className="relative mt-2 rounded-lg overflow-hidden border border-border">
                      <img src={proofImage} alt="Payment proof" className="w-full max-h-40 object-contain bg-secondary/30" />
                      <button
                        type="button"
                        onClick={() => { setProofImage(""); if (proofRef.current) proofRef.current.value = ""; }}
                        className="absolute top-2 right-2 rounded-full bg-black/70 p-1.5 text-white hover:bg-black"
                        aria-label="Remove proof"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                  <p className="text-[11px] text-muted-foreground">Upload a screenshot of your transfer/payment. Admin will verify and approve your ticket.</p>
                </div>
              )}

              <div className="flex items-center justify-between rounded-lg bg-primary/10 p-3">
                <span className="text-sm font-medium text-foreground">Total</span>
                <span className="text-lg font-bold text-primary">
                  {total === 0 ? "Free" : `₦${total.toLocaleString()}`}
                </span>
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full rounded-xl bg-[#25D366] hover:bg-[#1FB855] text-white font-semibold gap-2" disabled={isSubmitting}>
                {isSubmitting ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Redirecting you to WhatsApp...</>
                ) : (
                  <><MessageCircle className="h-5 w-5" /> Send Request via WhatsApp</>
                )}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Your booking details will be sent to us on WhatsApp to complete your booking.
              </p>
            </form>
          </>
        )}

        {step === "confirmation" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center py-6 space-y-5"
          >
            <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-4">
              <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-foreground">
                Your request has been received successfully.
              </h2>
              <p className="text-sm text-muted-foreground mt-2">
                You will now be redirected to WhatsApp to complete your booking.
              </p>
            </div>

            <div className="rounded-lg bg-secondary/50 p-4 w-full text-left space-y-1.5">
              <p className="text-sm font-semibold text-foreground">{event.title}</p>
              <p className="text-xs text-muted-foreground">{name} · {quantity} × {selectedTier.charAt(0).toUpperCase() + selectedTier.slice(1)}</p>
              <p className="text-xs text-muted-foreground">{new Date(event.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {event.time}</p>
              {total > 0 && (
                <p className="text-xs text-muted-foreground">Amount: <span className="font-semibold text-foreground">₦{total.toLocaleString()}</span></p>
              )}
            </div>

            <p className="text-xs text-muted-foreground">If WhatsApp didn't open, please check your browser pop-up settings.</p>

            <Button variant="outline" className="w-full" onClick={() => handleOpenChange(false)}>
              Close
            </Button>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}
