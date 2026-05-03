import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { QRCodeCanvas } from "qrcode.react";
import { CheckCircle2, Clock, XCircle, Download, ArrowLeft, Calendar, MapPin, Ticket as TicketIcon, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getPaymentById, type TicketPayment } from "@/lib/payments-store";
import { getEventByIdFromStore } from "@/lib/events-store";

export const Route = createFileRoute("/ticket/$paymentId")({
  head: () => ({
    meta: [
      { title: "Your Ticket — Maverick Event" },
      { name: "description", content: "View and download your event ticket." },
    ],
  }),
  component: TicketPage,
});

function TicketPage() {
  const { paymentId } = Route.useParams();
  const [payment, setPayment] = useState<TicketPayment | undefined>(undefined);
  const [tick, setTick] = useState(0);
  const ticketRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPayment(getPaymentById(paymentId));
  }, [paymentId, tick]);

  // Auto-poll while pending
  useEffect(() => {
    if (payment?.status !== "pending") return;
    const t = setInterval(() => setTick((n) => n + 1), 5000);
    return () => clearInterval(t);
  }, [payment?.status]);

  if (!payment) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display text-2xl font-bold text-foreground">Ticket not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">We couldn't find this booking on this device. If you booked from another device or browser, the record won't be visible here.</p>
        <Button className="mt-6" asChild><Link to="/events">Browse Events</Link></Button>
      </div>
    );
  }

  const event = getEventByIdFromStore(payment.eventId);
  const isApproved = payment.status === "approved";

  const handleDownload = async () => {
    if (!ticketRef.current) return;
    // Print-to-save fallback
    window.print();
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 md:py-16">
      <Link to="/events" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to events
      </Link>

      {payment.status === "pending" && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-5 text-center">
          <Clock className="mx-auto h-8 w-8 text-amber-500" />
          <h2 className="mt-2 font-display text-lg font-bold text-foreground">Pending Verification</h2>
          <p className="mt-1 text-sm text-muted-foreground">We're reviewing your payment. This page will refresh automatically — keep this link to check back anytime.</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => setTick((n) => n + 1)}>
            <RefreshCw className="h-3.5 w-3.5" /> Refresh status
          </Button>
        </motion.div>
      )}

      {payment.status === "rejected" && (
        <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/10 p-5 text-center">
          <XCircle className="mx-auto h-8 w-8 text-destructive" />
          <h2 className="mt-2 font-display text-lg font-bold text-foreground">Payment Rejected</h2>
          <p className="mt-1 text-sm text-muted-foreground">Please contact us on WhatsApp for help.</p>
        </div>
      )}

      <motion.div
        ref={ticketRef}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`relative overflow-hidden rounded-2xl border-2 ${isApproved ? "border-primary" : "border-border"} bg-card shadow-2xl print:shadow-none`}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-primary to-primary/70 px-6 py-5 text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TicketIcon className="h-5 w-5" />
              <span className="font-display text-sm font-bold uppercase tracking-wider">Maverick Event</span>
            </div>
            {isApproved ? (
              <Badge className="bg-white/20 text-white border-0 gap-1"><CheckCircle2 className="h-3 w-3" /> Valid</Badge>
            ) : (
              <Badge className="bg-white/20 text-white border-0 gap-1"><Clock className="h-3 w-3" /> Pending</Badge>
            )}
          </div>
          <h1 className="mt-3 font-display text-2xl md:text-3xl font-bold leading-tight">{payment.eventName}</h1>
        </div>

        {/* Body */}
        <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Attendee</p>
              <p className="font-display text-lg font-bold text-foreground">{payment.fullName}</p>
              <p className="text-xs text-muted-foreground">{payment.email} · {payment.phone}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Ticket Type</p>
                <p className="font-semibold capitalize text-foreground">{payment.ticketType} × {payment.quantity}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Amount Paid</p>
                <p className="font-semibold text-foreground">₦{payment.amount.toLocaleString()}</p>
              </div>
              {event && (
                <>
                  <div className="col-span-2">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Date & Time</p>
                    <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                      <Calendar className="h-3.5 w-3.5 text-primary" />
                      {new Date(event.date).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" })} · {event.time}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Location</p>
                    <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                      <MapPin className="h-3.5 w-3.5 text-primary" /> {event.location}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="rounded-lg bg-secondary/50 p-3">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Ticket ID</p>
              <p className="font-mono text-sm font-bold text-foreground">
                {isApproved ? payment.confirmationCode : "—————"}
              </p>
            </div>
          </div>

          {/* QR */}
          <div className="flex flex-col items-center gap-2">
            <div className={`rounded-xl bg-white p-3 ${isApproved ? "" : "opacity-30 grayscale"}`}>
              <QRCodeCanvas
                value={isApproved ? `MV-TICKET|${payment.confirmationCode}|${payment.eventId}|${payment.fullName}` : "pending"}
                size={140}
                level="H"
                includeMargin={false}
              />
            </div>
            <p className="text-[10px] text-muted-foreground">
              {isApproved ? "Scan at entry" : "Activates on approval"}
            </p>
          </div>
        </div>

        {/* Footer perforation */}
        <div className="border-t-2 border-dashed border-border bg-secondary/30 px-6 py-3 text-center">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Present this ticket at the entrance · Non-transferable
          </p>
        </div>
      </motion.div>

      {isApproved && (
        <div className="mt-6 flex gap-3 print:hidden">
          <Button variant="hero" size="lg" className="flex-1" onClick={handleDownload}>
            <Download className="h-4 w-4" /> Download / Print Ticket
          </Button>
        </div>
      )}

      <p className="mt-6 text-center text-xs text-muted-foreground print:hidden">
        Bookmark this page — your ticket will appear here once approved.
      </p>
    </div>
  );
}
