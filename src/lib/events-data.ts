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
    id: "bbq-night-2026",
    title: "BBQ Night Experience",
    description: "An electrifying night of live grilling, smoky flavors, and great music. Featuring top grill masters, craft drinks, and an unforgettable atmosphere. Come hungry and leave satisfied at the biggest BBQ event of the season.",
    date: "2026-05-15",
    time: "6:00 PM",
    location: "The Grand Arena, Lagos",
    category: "BBQ",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    status: "upcoming",
    prices: { regular: 5000, vip: 15000 },
    featured: true,
  },
  {
    id: "grill-fest-2026",
    title: "Maverick Grill Fest",
    description: "A premium outdoor grill festival featuring top chefs, live cooking demos, craft beverages, and live entertainment. Network with fellow food lovers while enjoying world-class grilled cuisine.",
    date: "2026-05-22",
    time: "12:00 PM",
    location: "Skyline Park, Abuja",
    category: "Festival",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80",
    status: "upcoming",
    prices: { regular: 8000, vip: 20000 },
    featured: true,
  },
  {
    id: "steak-masterclass-2026",
    title: "Steak Masterclass",
    description: "Learn the art of the perfect steak from professional grill masters. Hands-on cooking session with premium cuts, seasoning techniques, and wine pairings. A must for every meat lover.",
    date: "2026-06-10",
    time: "4:00 PM",
    location: "Eko Hotel, Lagos",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80",
    status: "upcoming",
    prices: { free: 0, regular: 3000, vip: 10000 },
    featured: true,
  },
  {
    id: "summer-cookout-2026",
    title: "Summer Cookout 2026",
    description: "The ultimate summer cookout celebration. Multiple grill stations, 20+ food vendors, live bands, and endless good vibes. Bring your crew and make memories at the biggest outdoor food festival of the year.",
    date: "2026-07-04",
    time: "2:00 PM",
    location: "Lekki Beach, Lagos",
    category: "Festival",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    status: "upcoming",
    prices: { regular: 7000, vip: 25000 },
  },
  {
    id: "smoke-fire-2026",
    title: "Smoke & Fire Pop-Up",
    description: "An exclusive pop-up dining experience featuring smoked meats, craft cocktails, and live jazz. Limited seating for an intimate culinary journey through fire and flavor.",
    date: "2026-04-20",
    time: "7:00 PM",
    location: "Whispering Palms, Badagry",
    category: "Dining",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    status: "ongoing",
    prices: { regular: 12000, vip: 30000 },
  },
  {
    id: "wing-fest-2026",
    title: "Wing Fest Challenge",
    description: "Think you can handle the heat? Join our wing-eating challenge with prizes for the bravest. Plus enjoy live DJs, cold drinks, and the best chicken wings in the city.",
    date: "2026-03-15",
    time: "5:00 PM",
    location: "Victoria Island Hub, Lagos",
    category: "Competition",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    status: "past",
    prices: { regular: 4000, vip: 8000 },
  },
];

export const testimonials = [
  {
    name: "James Adeyemi",
    text: "Maverick Grills events are always top-notch! The food, the energy, the people — everything is always on point. Can't wait for the next one!",
    event: "BBQ Night 2025",
    avatar: "JA",
  },
  {
    name: "Sarah Okafor",
    text: "The Grill Fest changed my weekends. I met amazing people and discovered flavors I never knew existed. Maverick Grills delivers every time!",
    event: "Grill Fest 2025",
    avatar: "SO",
  },
  {
    name: "David Hassan",
    text: "From the seamless ticket purchase to the incredible food itself, everything was flawless. Maverick Grills knows how to throw a legendary event.",
    event: "Steak Masterclass 2025",
    avatar: "DH",
  },
  {
    name: "Grace Nwosu",
    text: "I've attended every Maverick Grills event this year. Each one is unique and perfectly executed. The attention to detail is unmatched!",
    event: "Summer Cookout 2025",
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
