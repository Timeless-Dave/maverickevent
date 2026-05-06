import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle, Loader2 } from "lucide-react";

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.91h-2.33V22c4.78-.75 8.44-4.91 8.44-9.93z"/>
  </svg>
);
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { sendFormEmails, whatsappFallbackUrl } from "@/lib/email";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Maverick Event" },
      { name: "description", content: "Get in touch with Maverick Event. We'd love to hear from you." },
      { property: "og:title", content: "Contact Us — Maverick Event" },
      { property: "og:description", content: "Get in touch with Maverick Event." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    if (!name || !email || !message) {
      toast.error("Please complete all required fields");
      return;
    }

    setSubmitting(true);
    try {
      await sendFormEmails({
        form_type: "Contact Form",
        from_name: name,
        from_email: email,
        phone,
        message,
      });
      toast.success("Message sent! Check your email for confirmation.");
      setSent(true);
    } catch (err) {
      console.error(err);
      const wa = whatsappFallbackUrl(
        `Hello, I'm ${name} (${email}). ${message}`
      );
      toast.error("Email failed. Opening WhatsApp instead...");
      window.open(wa, "_blank", "noopener,noreferrer");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Get In Touch</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-2 text-foreground">Contact Us</h1>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Have a question, partnership inquiry, or just want to say hi? We'd love to hear from you.</p>
      </motion.div>

      <div className="grid gap-10 lg:grid-cols-5">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 space-y-4">
          {[
            { icon: Mail, label: "Email", value: "Maverickevent3@gmail.com", href: "mailto:Maverickevent3@gmail.com" },
            { icon: Phone, label: "Phone", value: "08064544333", href: "tel:+2348064544333" },
            { icon: MessageCircle, label: "WhatsApp", value: "Chat with us on WhatsApp", href: "https://wa.me/2348064544333?text=" + encodeURIComponent("Hello, I'm interested in your services. I would like to make an inquiry."), external: true },
            { icon: FacebookIcon, label: "Facebook", value: "Maverick Family", href: "https://www.facebook.com/share/1AtNKq5SyY/?mibextid=wwXIfr", external: true },
            { icon: MapPin, label: "Location", value: "Lagos, Nigeria" },
          ].map((c) => {
            const Wrapper: any = c.href ? "a" : "div";
            const wrapperProps = c.href
              ? { href: c.href, ...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {}) }
              : {};
            return (
              <Wrapper
                key={c.label}
                {...wrapperProps}
                className={`flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 ${c.href ? "hover:border-primary/40 hover:bg-card/80 transition-colors" : ""}`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary shrink-0">
                  <c.icon className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{c.label}</p>
                  <p className="text-sm text-muted-foreground break-all">{c.value}</p>
                </div>
              </Wrapper>
            );
          })}
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-3">
          {sent ? (
            <div className="flex flex-col items-center justify-center text-center rounded-xl border border-border bg-card p-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-primary mb-4">
                <Send className="h-7 w-7 text-white" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">Message Sent!</h2>
              <p className="text-muted-foreground mt-2">Thank you for contacting Maverick Event. We have received your request and will get back to you shortly.</p>
              <Button className="mt-6" onClick={() => setSent(false)}>Send Another</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-border bg-card p-6 md:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input id="name" name="name" required placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" name="email" type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" type="tel" placeholder="08012345678" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea id="message" name="message" required placeholder="Tell us what's on your mind..." rows={6} />
              </div>
              <Button variant="hero" size="lg" type="submit" className="w-full" disabled={submitting}>
                {submitting ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                ) : (
                  <>Send Message <Send className="h-4 w-4" /></>
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Google Map */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-12">
        <h2 className="font-display text-2xl font-bold text-foreground mb-4 text-center">Find Us</h2>
        <div className="rounded-xl overflow-hidden border border-border aspect-[16/9] md:aspect-[21/9]">
          <iframe
            title="Maverick Event Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253682.46310582427!2d3.1191397!3d6.548055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </motion.div>
    </div>
  );
}
