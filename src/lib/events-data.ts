export interface EventData {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  image: string;
  status: 'upcoming' | 'ongoing' | 'past';
  prices: {
    free?: number;
    regular: number;
    vip: number;
  };
  featured?: boolean;
}

export const events: EventData[] = [
  {
    id: "corporate-gala-2026",
    title: "Annual Corporate Gala Night",
    description: "A premium black-tie gala evening for executives and partners. Curated entertainment, professional hosting, immersive lighting, and seamless coordination from arrival to closing.",
    date: "2026-05-15",
    time: "6:00 PM",
    location: "The Grand Arena, Lagos",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80",
    status: "upcoming",
    prices: { regular: 5000, vip: 15000 },
    featured: true,
  },
  {
    id: "wedding-experience-2026",
    title: "Signature Wedding Experience",
    description: "A fully produced wedding experience with bespoke decor, professional MC, live entertainment, full guest logistics, and end-to-end coordination from rehearsal to reception.",
    date: "2026-05-22",
    time: "12:00 PM",
    location: "Skyline Park, Abuja",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    status: "upcoming",
    prices: { regular: 8000, vip: 20000 },
    featured: true,
  },
  {
    id: "industry-conference-2026",
    title: "Industry Leaders Conference",
    description: "A flagship conference connecting industry leaders with keynote sessions, panel discussions, networking lounges, and full event production handled by our team.",
    date: "2026-06-10",
    time: "9:00 AM",
    location: "Eko Hotel, Lagos",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
    status: "upcoming",
    prices: { free: 0, regular: 3000, vip: 10000 },
    featured: true,
  },
  {
    id: "live-concert-2026",
    title: "Maverick Live Concert",
    description: "A high-energy live concert experience with top artists, premium stage production, immersive sound and lighting, VIP hospitality and crowd-safe logistics.",
    date: "2026-07-04",
    time: "7:00 PM",
    location: "Lekki Beach, Lagos",
    category: "Concert",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80",
    status: "upcoming",
    prices: { regular: 7000, vip: 25000 },
  },
  {
    id: "exclusive-launch-2026",
    title: "Exclusive Brand Launch",
    description: "An invite-only brand launch experience featuring elegant decor, curated entertainment, professional hosting, and a polished red-carpet reception.",
    date: "2026-04-20",
    time: "7:00 PM",
    location: "Whispering Palms, Badagry",
    category: "Launch",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
    status: "ongoing",
    prices: { regular: 12000, vip: 30000 },
  },
  {
    id: "awards-night-2026",
    title: "Annual Awards Night",
    description: "A prestigious awards ceremony featuring stage production, professional MC, live performances, and seamless event management from red carpet to after-party.",
    date: "2026-03-15",
    time: "5:00 PM",
    location: "Victoria Island Hub, Lagos",
    category: "Awards",
    image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80",
    status: "past",
    prices: { regular: 4000, vip: 8000 },
  },
];

export const testimonials = [
  {
    name: "James Adeyemi",
    text: "Maverick Event handled our corporate gala flawlessly. The production, hosting, and coordination were world-class — our guests are still talking about it.",
    event: "Corporate Gala 2025",
    avatar: "JA",
  },
  {
    name: "Sarah Okafor",
    text: "Our wedding day was magical. From the decor to the MC and entertainment, every detail was perfectly produced. A truly professional team.",
    event: "Wedding Experience 2025",
    avatar: "SO",
  },
  {
    name: "David Hassan",
    text: "The conference logistics, ticketing, and on-site coordination were seamless. Maverick Event is now our go-to event production partner.",
    event: "Industry Conference 2025",
    avatar: "DH",
  },
  {
    name: "Grace Nwosu",
    text: "We trusted Maverick Event with our brand launch and they delivered an unforgettable experience. Polished, professional, and on-brand throughout.",
    event: "Brand Launch 2025",
    avatar: "GN",
  },
];

export function getEventById(id: string): EventData | undefined {
  return events.find(e => e.id === id);
}

export function getFeaturedEvents(): EventData[] {
  return events.filter(e => e.featured);
}

export function getEventsByStatus(status: EventData['status']): EventData[] {
  return events.filter(e => e.status === status);
}
