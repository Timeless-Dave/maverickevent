import { events as staticEvents, type EventData } from "./events-data";

let customEvents: EventData[] = [];

// Load from localStorage on client
if (typeof window !== "undefined") {
  try {
    const stored = localStorage.getItem("maverick-custom-events");
    if (stored) customEvents = JSON.parse(stored);
  } catch {}
}

function persist() {
  if (typeof window !== "undefined") {
    localStorage.setItem("maverick-custom-events", JSON.stringify(customEvents));
  }
}

export function getAllEvents(): EventData[] {
  return [...staticEvents, ...customEvents];
}

export function getCustomEvents(): EventData[] {
  return [...customEvents];
}

export function addCustomEvent(event: EventData) {
  customEvents = [...customEvents, event];
  persist();
}

export function deleteCustomEvent(id: string) {
  customEvents = customEvents.filter((e) => e.id !== id);
  persist();
}

export function getEventByIdFromStore(id: string): EventData | undefined {
  return getAllEvents().find((e) => e.id === id);
}
