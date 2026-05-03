export type PaymentStatus = "pending" | "approved" | "rejected";

export interface TicketPayment {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  eventId: string;
  eventName: string;
  ticketType: string;
  quantity: number;
  amount: number;
  proofImage: string; // data URL
  status: PaymentStatus;
  createdAt: number;
  reviewedAt?: number;
  confirmationCode?: string;
}

const KEY = "maverick-ticket-payments";

let payments: TicketPayment[] = [];

if (typeof window !== "undefined") {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored) payments = JSON.parse(stored);
  } catch {}
}

function persist() {
  if (typeof window !== "undefined") {
    localStorage.setItem(KEY, JSON.stringify(payments));
  }
}

export function getPayments(): TicketPayment[] {
  return [...payments].sort((a, b) => b.createdAt - a.createdAt);
}

export function getPaymentById(id: string): TicketPayment | undefined {
  return payments.find((p) => p.id === id);
}

export function getPaymentByCode(code: string): TicketPayment | undefined {
  const c = code.trim().toUpperCase();
  return payments.find((p) => p.confirmationCode?.toUpperCase() === c);
}

export function addPayment(p: Omit<TicketPayment, "id" | "status" | "createdAt">): TicketPayment {
  const entry: TicketPayment = {
    ...p,
    id: `pay-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    status: "pending",
    createdAt: Date.now(),
  };
  payments = [entry, ...payments];
  persist();
  return entry;
}

export function updatePaymentStatus(id: string, status: PaymentStatus): TicketPayment | undefined {
  const idx = payments.findIndex((p) => p.id === id);
  if (idx === -1) return;
  const updated: TicketPayment = {
    ...payments[idx],
    status,
    reviewedAt: Date.now(),
    confirmationCode:
      status === "approved"
        ? payments[idx].confirmationCode || `MV-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
        : payments[idx].confirmationCode,
  };
  payments = [...payments.slice(0, idx), updated, ...payments.slice(idx + 1)];
  persist();
  return updated;
}

export function deletePayment(id: string) {
  payments = payments.filter((p) => p.id !== id);
  persist();
}
