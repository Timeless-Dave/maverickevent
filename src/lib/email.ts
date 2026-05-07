export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mpqblbvb";
export const ADMIN_EMAIL = "Maverickevent3@gmail.com";

export interface FormSubmission {
  form_type: string;
  from_name: string;
  from_email: string;
  phone?: string;
  event_type?: string;
  message: string;
}

export async function sendFormEmails(payload: FormSubmission) {
  const body = {
    _subject: `${payload.form_type} — ${payload.from_name}`,
    _replyto: payload.from_email,
    form_type: payload.form_type,
    name: payload.from_name,
    email: payload.from_email,
    phone: payload.phone ?? "",
    event: payload.event_type ?? "",
    message: payload.message,
    to_email: ADMIN_EMAIL,
  };

  const res = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Formspree submission failed: ${res.status}`);
  }
}
