import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Search, Loader2 } from "lucide-react";
import { useState } from "react";
import { EventCard } from "@/components/EventCard";
import { useEvents } from "@/lib/events-store";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Maverick Event" },
      { name: "description", content: "Browse all Maverick Event events. Find your next unforgettable food experience." },
      { property: "og:title", content: "Events — Maverick Event" },
      { property: "og:description", content: "Browse all Maverick Event events." },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  const { events: allEvents, loading } = useEvents();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const categories = ["All", ...Array.from(new Set(allEvents.map(e => e.category)))];
  const statuses = ["All", "upcoming", "ongoing", "past"];

  const filtered = allEvents.filter(e => {
    if (search && !e.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== "All" && e.category !== category) return false;
    if (status !== "All" && e.status !== status) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">Discover</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-2 text-foreground">All Events</h1>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Find your next unforgettable food experience</p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${category === c ? 'gradient-primary text-white shadow-md' : 'bg-secondary text-secondary-foreground hover:bg-primary/10'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 mb-8 flex-wrap">
        {statuses.map(s => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all capitalize ${status === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'}`}
          >
            {s === "All" ? "All Status" : s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
          <Loader2 className="h-5 w-5 animate-spin" /> Loading events...
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <p className="text-lg font-medium">No events found</p>
          <p className="text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <EventCard event={event} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
