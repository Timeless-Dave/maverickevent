import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Plus, Trash2, CalendarPlus, LayoutDashboard, Upload, X, Lock, LogOut, ShieldCheck, Receipt, Check, XCircle, Eye, Clock as ClockIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { addCustomEvent, deleteCustomEvent, getCustomEvents, getAllEvents } from "@/lib/events-store";
import type { EventData } from "@/lib/events-data";
import { getPayments, updatePaymentStatus, deletePayment, type TicketPayment, type PaymentStatus } from "@/lib/payments-store";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel — Maverick Event" },
      { name: "description", content: "Manage events for Maverick Event." },
    ],
  }),
  component: AdminPage,
});

const defaultForm = {
  title: "",
  description: "",
  date: "",
  time: "",
  location: "",
  category: "Corporate",
  image: "",
  regular: "",
  vip: "",
};

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [form, setForm] = useState(defaultForm);
  const [customs, setCustoms] = useState(getCustomEvents());
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [payments, setPayments] = useState<TicketPayment[]>([]);
  const [paymentFilter, setPaymentFilter] = useState<PaymentStatus | "all">("all");
  const [previewPayment, setPreviewPayment] = useState<TicketPayment | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") setPayments(getPayments());
  }, []);

  const refreshPayments = () => setPayments(getPayments());

  const handlePaymentAction = (id: string, status: PaymentStatus) => {
    const updated = updatePaymentStatus(id, status);
    refreshPayments();
    if (status === "approved" && updated) {
      toast.success(`Payment approved · Ticket ${updated.confirmationCode}`);
    } else if (status === "rejected") {
      toast.error("Payment rejected");
    }
  };

  const handlePaymentDelete = (id: string) => {
    deletePayment(id);
    refreshPayments();
  };


  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("mv-admin-auth") === "ok") {
      setAuthed(true);
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === "Maverick2026") {
      sessionStorage.setItem("mv-admin-auth", "ok");
      setAuthed(true);
      setAuthError("");
      setPasscode("");
    } else {
      setAuthError("Access Denied. Incorrect passcode.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("mv-admin-auth");
    setAuthed(false);
  };

  if (!authed) {
    return (
      <div className="mx-auto flex min-h-[80vh] max-w-md items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full rounded-2xl border border-border bg-card p-6 md:p-8 shadow-xl"
        >
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 rounded-full bg-primary/10 p-3">
              <Lock className="h-7 w-7 text-primary" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground">Admin Access</h1>
            <p className="mt-1 text-sm text-muted-foreground">Enter the admin passcode to continue.</p>
          </div>
          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="passcode">Passcode</Label>
              <Input
                id="passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter admin passcode"
                autoFocus
              />
            </div>
            {authError && (
              <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
                {authError}
              </p>
            )}
            <Button type="submit" variant="hero" size="lg" className="w-full">
              <ShieldCheck className="h-4 w-4" /> Unlock Admin Access
            </Button>
          </form>
        </motion.div>
      </div>
    );
  }

  const allEvents = getAllEvents();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newEvent: EventData = {
      id: `custom-${Date.now().toString(36)}`,
      title: form.title,
      description: form.description,
      date: form.date,
      time: form.time,
      location: form.location,
      category: form.category,
      image: form.image || "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
      status: "upcoming",
      prices: {
        regular: parseInt(form.regular) || 5000,
        vip: parseInt(form.vip) || 15000,
      },
    };
    addCustomEvent(newEvent);
    setCustoms(getCustomEvents());
    setForm(defaultForm);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDelete = (id: string) => {
    deleteCustomEvent(id);
    setCustoms(getCustomEvents());
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)) {
      setUploadError("Please upload a JPG, PNG or WEBP image.");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setUploadError("Image must be smaller than 3MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set("image", reader.result as string);
    reader.readAsDataURL(file);
  };

  const set = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <LayoutDashboard className="h-7 w-7 text-primary" />
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">Admin Panel</h1>
          </div>
          <p className="text-muted-foreground">Manage events for Maverick Event. Changes appear instantly on the Events page.</p>
          <Badge variant="outline" className="mt-2 text-xs">Admin Session Active</Badge>
        </div>
        <Button variant="outline" onClick={handleLogout} className="self-start">
          <LogOut className="h-4 w-4" /> Logout
        </Button>
      </motion.div>

      <Tabs defaultValue="events" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="events" className="gap-2"><CalendarPlus className="h-4 w-4" /> Events</TabsTrigger>
          <TabsTrigger value="payments" className="gap-2">
            <Receipt className="h-4 w-4" /> Ticket Payments
            {payments.filter((p) => p.status === "pending").length > 0 && (
              <Badge className="ml-1 h-5 px-1.5 text-[10px] bg-primary text-primary-foreground border-0">
                {payments.filter((p) => p.status === "pending").length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="events">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Add Event Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <div className="rounded-xl border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <CalendarPlus className="h-5 w-5 text-primary" /> Add New Event
            </h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Event Title</Label>
                <Input id="title" required value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Annual Corporate Gala" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="desc">Description</Label>
                <Textarea id="desc" required value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Describe the event..." rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" required value={form.date} onChange={(e) => set("date", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input id="time" required value={form.time} onChange={(e) => set("time", e.target.value)} placeholder="e.g. 6:00 PM" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="loc">Location</Label>
                <Input id="loc" required value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="e.g. The Grand Arena, Lagos" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cat">Category</Label>
                <Input id="cat" value={form.category} onChange={(e) => set("category", e.target.value)} placeholder="Corporate" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="img-upload">Upload image from gallery or camera</Label>
                <input
                  ref={fileInputRef}
                  id="img-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleFileUpload}
                  className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90 cursor-pointer"
                />
                {uploadError && <p className="text-xs text-destructive">{uploadError}</p>}
                {form.image && (
                  <div className="relative mt-2 rounded-lg overflow-hidden border border-border">
                    <img src={form.image} alt="Event preview" className="w-full h-40 object-cover" />
                    <button
                      type="button"
                      onClick={() => { set("image", ""); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                      className="absolute top-2 right-2 rounded-full bg-black/70 p-1.5 text-white hover:bg-black"
                      aria-label="Remove image"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
                <details className="text-xs text-muted-foreground">
                  <summary className="cursor-pointer hover:text-foreground">Or paste an image URL instead</summary>
                  <Input
                    className="mt-2"
                    value={form.image.startsWith("data:") ? "" : form.image}
                    onChange={(e) => set("image", e.target.value)}
                    placeholder="https://..."
                  />
                </details>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reg">Regular Price (₦)</Label>
                  <Input id="reg" type="number" required value={form.regular} onChange={(e) => set("regular", e.target.value)} placeholder="5000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vipPrice">VIP Price (₦)</Label>
                  <Input id="vipPrice" type="number" required value={form.vip} onChange={(e) => set("vip", e.target.value)} placeholder="15000" />
                </div>
              </div>
              <Button variant="hero" size="lg" type="submit" className="w-full">
                <Plus className="h-4 w-4" /> Add Event
              </Button>
            </form>
          </div>
        </motion.div>

        {/* Events List */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="font-display text-xl font-bold text-foreground mb-4">All Events ({allEvents.length})</h2>
          <div className="space-y-3 max-h-[700px] overflow-y-auto pr-2">
            {allEvents.map((event) => {
              const isCustom = customs.some((c) => c.id === event.id);
              return (
                <div key={event.id} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-all hover:shadow-sm">
                  <img src={event.image} alt={event.title} className="h-14 w-14 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.date} · {event.location}</p>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="outline" className="text-[10px]">{event.category}</Badge>
                      {isCustom && <Badge className="text-[10px] bg-primary/10 text-primary border-0">Custom</Badge>}
                    </div>
                  </div>
                  {isCustom && (
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 shrink-0" onClick={() => handleDelete(event.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
        </TabsContent>

        <TabsContent value="payments">
          <PaymentsPanel
            payments={payments}
            filter={paymentFilter}
            setFilter={setPaymentFilter}
            onAction={handlePaymentAction}
            onDelete={handlePaymentDelete}
            onPreview={setPreviewPayment}
          />
        </TabsContent>
      </Tabs>

      <Dialog open={!!previewPayment} onOpenChange={(o) => !o && setPreviewPayment(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">Payment Proof — {previewPayment?.fullName}</DialogTitle>
          </DialogHeader>
          {previewPayment?.proofImage ? (
            <img src={previewPayment.proofImage} alt="Payment proof" className="w-full rounded-lg border border-border" />
          ) : (
            <p className="text-sm text-muted-foreground">No proof image uploaded.</p>
          )}
          {previewPayment && (
            <div className="text-sm text-muted-foreground space-y-1 pt-2 border-t border-border">
              <p><span className="text-foreground font-medium">Event:</span> {previewPayment.eventName}</p>
              <p><span className="text-foreground font-medium">Tier:</span> {previewPayment.ticketType} × {previewPayment.quantity}</p>
              <p><span className="text-foreground font-medium">Amount:</span> ₦{previewPayment.amount.toLocaleString()}</p>
              <p><span className="text-foreground font-medium">Phone:</span> {previewPayment.phone}</p>
              <p><span className="text-foreground font-medium">Email:</span> {previewPayment.email}</p>
              {previewPayment.confirmationCode && (
                <p><span className="text-foreground font-medium">Ticket Code:</span> {previewPayment.confirmationCode}</p>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
