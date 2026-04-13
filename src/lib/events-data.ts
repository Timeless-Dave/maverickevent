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
    id: "glow-night-2026",
    title: "Glow Night Experience",
    description: "An electrifying night of music, lights, and dance. Featuring top DJs, neon art installations, and an unforgettable atmosphere. Dress in your brightest neon and let the night glow! This event brings together the best of nightlife with immersive visual experiences.",
    date: "2026-05-15",
    time: "8:00 PM",
    location: "The Grand Arena, Lagos",
    category: "Party",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
    status: "upcoming",
    prices: { regular: 5000, vip: 15000 },
    featured: true,
  },
  {
    id: "queens-brunch-2026",
    title: "Queens' Brunch & Network",
    description: "A luxurious brunch experience for ambitious women. Connect with like-minded queens, enjoy gourmet food, and hear from inspiring speakers. Build your network while indulging in an exquisite culinary experience.",
    date: "2026-05-22",
    time: "11:00 AM",
    location: "Skyline Lounge, Abuja",
    category: "Networking",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80",
    status: "upcoming",
    prices: { regular: 8000, vip: 20000 },
    featured: true,
  },
  {
    id: "fashion-fusion-2026",
    title: "Fashion Fusion Show",
    description: "Where fashion meets art. Watch stunning runway presentations from emerging designers, enjoy live music, and shop exclusive collections. A celebration of style, creativity, and bold self-expression.",
    date: "2026-06-10",
    time: "6:00 PM",
    location: "Eko Hotel, Lagos",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    status: "upcoming",
    prices: { free: 0, regular: 3000, vip: 10000 },
    featured: true,
  },
  {
    id: "summer-fest-2026",
    title: "Summer Fest 2026",
    description: "The ultimate summer celebration. Three stages, 20+ artists, food trucks, and endless vibes. Bring your squad and make memories that last forever at the biggest outdoor festival of the year.",
    date: "2026-07-04",
    time: "2:00 PM",
    location: "Lekki Beach, Lagos",
    category: "Festival",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
    status: "upcoming",
    prices: { regular: 7000, vip: 25000 },
  },
  {
    id: "wellness-retreat-2026",
    title: "Wellness & Glow Retreat",
    description: "A full-day wellness retreat featuring yoga sessions, meditation, spa treatments, and healthy cuisine. Recharge your mind, body, and spirit in a serene and uplifting environment.",
    date: "2026-04-20",
    time: "9:00 AM",
    location: "Whispering Palms, Badagry",
    category: "Wellness",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80",
    status: "ongoing",
    prices: { regular: 12000, vip: 30000 },
  },
  {
    id: "paint-sip-2026",
    title: "Paint & Sip Night",
    description: "Unleash your inner artist! Join us for a relaxing evening of painting and wine. No experience needed — just bring your creativity and we'll provide the canvas, paints, and good vibes.",
    date: "2026-03-15",
    time: "7:00 PM",
    location: "Art House, Victoria Island",
    category: "Art",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80",
    status: "past",
    prices: { regular: 4000, vip: 8000 },
  },
];

export const testimonials = [
  {
    name: "Amara Johnson",
    text: "Marvel Girls events are always top-notch! The energy, the people, the vibes — everything is always perfect. Can't wait for the next one!",
    event: "Glow Night 2025",
    avatar: "AJ",
  },
  {
    name: "Chioma Okafor",
    text: "The Queens' Brunch changed my life. I met my business partner there and we've been thriving ever since. Thank you, Marvel Girls!",
    event: "Queens' Brunch 2025",
    avatar: "CO",
  },
  {
    name: "Fatima Hassan",
    text: "From the seamless ticket purchase to the incredible event itself, everything was flawless. Marvel Girls knows how to deliver an unforgettable experience.",
    event: "Fashion Fusion 2025",
    avatar: "FH",
  },
  {
    name: "Grace Adeyemi",
    text: "I've attended every Marvel Girls event this year. Each one is unique and beautifully curated. The attention to detail is unmatched!",
    event: "Summer Fest 2025",
    avatar: "GA",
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
