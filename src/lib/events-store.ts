import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { EventData } from "./events-data";

type Row = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  image: string;
  status: string;
  price_free: number | null;
  price_regular: number;
  price_vip: number;
  featured: boolean;
  available_tickets: number | null;
};

function rowToEvent(r: Row): EventData {
  return {
    id: r.id,
    title: r.title,
    description: r.description,
    date: r.date,
    time: r.time,
    location: r.location,
    category: r.category,
    image: r.image,
    status: (r.status as EventData["status"]) ?? "upcoming",
    prices: {
      ...(r.price_free !== null ? { free: r.price_free } : {}),
      regular: r.price_regular,
      vip: r.price_vip,
    },
    featured: r.featured,
  };
}

// In-memory cache shared across consumers; warmed on first fetch + realtime.
let cache: EventData[] = [];
const subscribers = new Set<(events: EventData[]) => void>();
let initialized = false;
let channel: ReturnType<typeof supabase.channel> | null = null;

function notify() {
  for (const fn of subscribers) fn(cache);
}

async function fetchAll() {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("date", { ascending: true });
  if (error) throw error;
  cache = (data as Row[]).map(rowToEvent);
  notify();
}

function ensureSubscribed() {
  if (channel || typeof window === "undefined") return;
  channel = supabase
    .channel("events-changes")
    .on("postgres_changes", { event: "*", schema: "public", table: "events" }, () => {
      fetchAll().catch(() => {});
    })
    .subscribe();
}

export async function initEventsStore() {
  if (initialized) return;
  initialized = true;
  ensureSubscribed();
  await fetchAll();
}

export function useEvents() {
  const [events, setEvents] = useState<EventData[]>(cache);
  const [loading, setLoading] = useState(!initialized);

  useEffect(() => {
    subscribers.add(setEvents);
    ensureSubscribed();
    if (!initialized) {
      initialized = true;
      fetchAll().finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
    return () => {
      subscribers.delete(setEvents);
    };
  }, []);

  return { events, loading };
}

export function getCachedEvents(): EventData[] {
  return cache;
}

export function getEventByIdFromStore(id: string): EventData | undefined {
  return cache.find((e) => e.id === id);
}

export async function fetchEventById(id: string): Promise<EventData | undefined> {
  const cached = getEventByIdFromStore(id);
  if (cached) return cached;
  const { data, error } = await supabase.from("events").select("*").eq("id", id).maybeSingle();
  if (error || !data) return undefined;
  return rowToEvent(data as Row);
}

export async function addEvent(event: EventData): Promise<void> {
  const { error } = await supabase.from("events").insert({
    id: event.id,
    title: event.title,
    description: event.description,
    date: event.date,
    time: event.time,
    location: event.location,
    category: event.category,
    image: event.image,
    status: event.status,
    price_free: event.prices.free ?? null,
    price_regular: event.prices.regular,
    price_vip: event.prices.vip,
    featured: event.featured ?? false,
  });
  if (error) throw error;
  await fetchAll();
}

export async function deleteEvent(id: string): Promise<void> {
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw error;
  await fetchAll();
}
