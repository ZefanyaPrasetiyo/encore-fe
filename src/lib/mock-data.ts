import { Event } from "@/types/ticket";

// Mock benefits
const mockBenefits = [
  {
    id: "benefit-1",
    name: "VIP Lounge Access",
    description: "Exclusive access to premium lounge area",
    icon_url: "sparkles",
  },
  {
    id: "benefit-2",
    name: "Merchandise Exclusive",
    description: "Limited edition event merchandise",
    icon_url: "gift",
  },
  {
    id: "benefit-3",
    name: "Front Row Seating",
    description: "Priority seating at the front of the stage",
    icon_url: "music",
  },
  {
    id: "benefit-4",
    name: "Free Dinner",
    description: "Complimentary dinner before the event",
    icon_url: "utensils",
  },
  {
    id: "benefit-5",
    name: "Meet & Greet",
    description: "Opportunity to meet the artists",
    icon_url: "users",
  },
];

// Mock events with ticket categories
export const mockEvents: Record<string, Event> = {
  "event-1": {
    id: "event-1",
    title: "Summer Music Festival 2026",
    description:
      "Nikmati pertunjukan spektakuler dari artis-artis terbaik. Musik, hiburan, dan pengalaman yang tak terlupakan menanti Anda.",
    start_date: "2026-12-20T18:00:00Z",
    end_date: "2026-12-20T23:00:00Z",
    venue: {
      id: "venue-1",
      name: "Jakarta Convention Center",
    },
    artist: {
      id: "artist-1",
      name: "Artis Terkenal",
    },
    banner_url: "https://via.placeholder.com/1200x400?text=Summer+Music+Festival",
    status: "published",
    ticket_categories: [
      {
        id: "cat-1",
        event_id: "event-1",
        name: "VIP Premium",
        price: 1500000,
        quota: 100,
        reserved_quota: 10,
        sold_quota: 25,
        is_active: true,
        benefits: [mockBenefits[0], mockBenefits[1], mockBenefits[2], mockBenefits[4]],
        created_at: "2026-12-01T00:00:00Z",
      },
      {
        id: "cat-2",
        event_id: "event-1",
        name: "Regular",
        price: 500000,
        quota: 500,
        reserved_quota: 50,
        sold_quota: 200,
        is_active: true,
        benefits: [mockBenefits[1]],
        created_at: "2026-12-01T00:00:00Z",
      },
      {
        id: "cat-3",
        event_id: "event-1",
        name: "Student Discount",
        price: 300000,
        quota: 150,
        reserved_quota: 20,
        sold_quota: 100,
        is_active: true,
        benefits: [],
        created_at: "2026-12-01T00:00:00Z",
      },
      {
        id: "cat-4",
        event_id: "event-1",
        name: "Family Package",
        price: 2000000,
        quota: 50,
        reserved_quota: 5,
        sold_quota: 45,
        is_active: true,
        benefits: [mockBenefits[0], mockBenefits[3]],
        created_at: "2026-12-01T00:00:00Z",
      },
    ],
  },
  "event-2": {
    id: "event-2",
    title: "Indie Rock Night",
    description: "Saksikan pertunjukan rock indie terbaik dengan artis-artis pilihan.",
    start_date: "2026-12-22T19:00:00Z",
    end_date: "2026-12-22T23:30:00Z",
    venue: {
      id: "venue-2",
      name: "Indonesia Arena",
    },
    artist: {
      id: "artist-2",
      name: "Rock Legends",
    },
    banner_url: "https://via.placeholder.com/1200x400?text=Indie+Rock+Night",
    status: "published",
    ticket_categories: [
      {
        id: "cat-5",
        event_id: "event-2",
        name: "Gold Ticket",
        price: 800000,
        quota: 200,
        reserved_quota: 15,
        sold_quota: 150,
        is_active: true,
        benefits: [mockBenefits[0], mockBenefits[2]],
        created_at: "2026-12-01T00:00:00Z",
      },
      {
        id: "cat-6",
        event_id: "event-2",
        name: "Silver Ticket",
        price: 400000,
        quota: 400,
        reserved_quota: 30,
        sold_quota: 350,
        is_active: true,
        benefits: [],
        created_at: "2026-12-01T00:00:00Z",
      },
    ],
  },
};

export function getMockEvent(eventId: string): Event | null {
  return mockEvents[eventId] || null;
}

export function getMockBenefit(benefitId: string) {
  return mockBenefits.find((b) => b.id === benefitId) || null;
}
