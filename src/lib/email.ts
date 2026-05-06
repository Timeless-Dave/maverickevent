import emailjs from "@emailjs/browser";

export const EMAILJS_SERVICE_ID = "service_service_mhy0o4d";
export const EMAILJS_ADMIN_TEMPLATE_ID = "template_v2isu7e";
export const EMAILJS_USER_TEMPLATE_ID = "template_n9wzsrw";
export const EMAILJS_PUBLIC_KEY = "xmaLmsYRDjMLYsr3F";
export const ADMIN_EMAIL = "Maverickevent3@gmail.com";
export const WHATSAPP_FALLBACK = "2348064544333";

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

export interface FormSubmission {
  form_type: string;
  from_name: string;
  from_email: string;
  phone?: string;
  event_type?: string;
  message: string;
}

export async function sendFormEmails(payload: FormSubmission) {
  const params: Record<string, string> = {
    form_type: payload.form_type,
    from_name: payload.from_name,
    from_email: payload.from_email,
    phone: payload.phone ?? "",
    event_type: payload.event_type ?? "",
    message: payload.message,
    to_email: ADMIN_EMAIL,
    reply_to: payload.from_email,
  };

  // Admin notification (must succeed)
  await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_ADMIN_TEMPLATE_ID, params);

  // User confirmation (best effort)
  try {
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_USER_TEMPLATE_ID, params);
  } catch (err) {
    console.warn("User confirmation email failed", err);
  }
}

export function whatsappFallbackUrl(message: string) {
  return `https://wa.me/${WHATSAPP_FALLBACK}?text=${encodeURIComponent(message)}`;
}
