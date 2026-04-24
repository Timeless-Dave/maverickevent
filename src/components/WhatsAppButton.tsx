import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/2348064544333?text=" +
  encodeURIComponent("Hello, I'm interested in your services. I would like to make an inquiry.");

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl animate-pulse-glow"
      aria-label="Chat on WhatsApp"
      style={{ boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)' }}
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
