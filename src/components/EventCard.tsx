import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Calendar, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TicketModal } from "@/components/TicketModal";
import type { EventData } from "@/lib/events-data";
const statusColors: Record<EventData['status'], string> = {
  upcoming: "bg-primary text-primary-foreground",
  ongoing: "bg-gold text-gold-foreground",
  past: "bg-muted text-muted-foreground",
};

export function EventCard({ event }: { event: EventData }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Card className="group overflow-hidden border-border/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
        <div className="relative overflow-hidden aspect-[16/10]">
          <img
            src={event.image}
            alt={event.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <Badge className={`absolute top-3 left-3 ${statusColors[event.status]} border-0 text-xs`}>
            {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
          </Badge>
          <Badge variant="outline" className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm text-xs border-0">
            {event.category}
          </Badge>
        </div>
        <CardContent className="p-5">
          <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          <div className="space-y-1.5 text-sm text-muted-foreground mb-4">
            <p className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-primary" />{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            <p className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-primary" />{event.time}</p>
            <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" />{event.location}</p>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">
              {event.prices.free !== undefined ? "Free" : `₦${event.prices.regular.toLocaleString()}`}
            </span>
            {event.status === "past" ? (
              <Button size="sm" variant="hero" asChild>
                <Link to="/events/$eventId" params={{ eventId: event.id }}>View Details</Link>
              </Button>
            ) : (
              <Button size="sm" variant="hero" onClick={() => setModalOpen(true)}>
                Buy Tickets
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <TicketModal event={event} open={modalOpen} onOpenChange={setModalOpen} />
    </>
  );
}
