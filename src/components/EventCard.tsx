import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Calendar, MapPin, Clock, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { TicketModal } from "@/components/TicketModal";
import type { EventData } from "@/lib/events-data";

const statusColors: Record<EventData['status'], string> = {
  upcoming: "bg-primary text-primary-foreground",
  ongoing: "bg-gold text-gold-foreground",
  past: "bg-muted text-muted-foreground",
};

export function EventCard({ event }: { event: EventData }) {
  const [ticketOpen, setTicketOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <>
      <Card className="group overflow-hidden border-border/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          className="block w-full text-left"
          aria-label={`View details for ${event.title}`}
        >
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
        </button>
        <CardContent className="p-5">
          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="block text-left w-full"
          >
            <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
              {event.title}
            </h3>
          </button>
          <div className="space-y-1.5 text-sm text-muted-foreground mb-4">
            <p className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-primary" />{formattedDate}</p>
            <p className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-primary" />{event.time}</p>
            <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" />{event.location}</p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-foreground">
              {event.prices.free !== undefined ? "Free" : `₦${event.prices.regular.toLocaleString()}`}
            </span>
            {event.status === "past" ? (
              <Button size="sm" variant="hero" onClick={() => setDetailsOpen(true)}>
                View Details
              </Button>
            ) : (
              <Button size="sm" variant="hero" onClick={() => setTicketOpen(true)}>
                Buy Tickets
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <TicketModal event={event} open={ticketOpen} onOpenChange={setTicketOpen} />

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden max-h-[90vh] flex flex-col gap-0 border-border bg-card data-[state=open]:slide-in-from-bottom-4">
          <div className="relative shrink-0">
            <img
              src={event.image}
              alt={event.title}
              className="w-full aspect-[16/9] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex flex-wrap gap-2">
              <Badge className={`${statusColors[event.status]} border-0 text-xs`}>
                {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
              </Badge>
              <Badge variant="outline" className="bg-background/80 backdrop-blur-sm text-xs border-0">
                {event.category}
              </Badge>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div>
              <DialogTitle className="font-display text-2xl md:text-3xl font-bold text-foreground">
                {event.title}
              </DialogTitle>
              <DialogDescription className="sr-only">Event details</DialogDescription>
            </div>

            <div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              <p className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary shrink-0" />{formattedDate}</p>
              <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary shrink-0" />{event.time}</p>
              <p className="flex items-center gap-2 sm:col-span-2"><MapPin className="h-4 w-4 text-primary shrink-0" />{event.location}</p>
              <p className="flex items-center gap-2 sm:col-span-2">
                <Tag className="h-4 w-4 text-primary shrink-0" />
                <span className="font-semibold text-foreground">
                  {event.prices.free !== undefined ? "Free entry available" : `From ₦${event.prices.regular.toLocaleString()}`}
                </span>
              </p>
            </div>

            <p className="text-sm md:text-base text-foreground/85 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          <div className="shrink-0 border-t border-border bg-card/50 backdrop-blur p-4 flex flex-col sm:flex-row gap-2">
            <Button variant="outline" asChild className="sm:flex-1">
              <Link to="/events/$eventId" params={{ eventId: event.id }} onClick={() => setDetailsOpen(false)}>
                View Full Page
              </Link>
            </Button>
            {event.status !== "past" && (
              <Button
                variant="hero"
                className="sm:flex-1"
                onClick={() => { setDetailsOpen(false); setTicketOpen(true); }}
              >
                Buy Tickets
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
